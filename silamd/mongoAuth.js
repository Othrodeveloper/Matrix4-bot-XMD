'use strict';
const { BufferJSON, initAuthCreds, proto } = require('@silatech/baileys');

// MongoDB-backed Baileys auth state (creds + Signal keys).
function makeMongoAuth(db) {
  const col = db.collection('wa_auth');
  const read = async (id) => {
    const item = await col.findOne({ _id: id });
    return item ? JSON.parse(item.value, BufferJSON.reviver) : null;
  };
  const doc = (id, value) => ({
    updateOne: {
      filter: { _id: id },
      update: { $set: { value: JSON.stringify(value, BufferJSON.replacer), updatedAt: new Date() } },
      upsert: true
    }
  });
  return {
    async state() {
      const creds = (await read('creds')) || initAuthCreds();
      return {
        creds,
        keys: {
          get: async (type, ids) => {
            const result = {};
            await Promise.all(ids.map(async (id) => {
              let value = await read(`key:${type}:${id}`);
              if (type === 'app-state-sync-key' && value) value = proto.Message.AppStateSyncKeyData.fromObject(value);
              result[id] = value;
            }));
            return result;
          },
          set: async (data) => {
            const ops = [];
            for (const [type, entries] of Object.entries(data)) {
              for (const [id, value] of Object.entries(entries)) {
                const key = `key:${type}:${id}`;
                ops.push(value ? doc(key, value) : { deleteOne: { filter: { _id: key } } });
              }
            }
            if (ops.length) await col.bulkWrite(ops, { ordered: false });
          }
        }
      };
    },
    saveCreds: async (creds) => col.bulkWrite([doc('creds', creds)]),
    hasSession: async () => !!(await col.findOne({ _id: 'creds' }, { projection: { _id: 1 } })),
    clear: async () => col.deleteMany({})
  };
}
module.exports = { makeMongoAuth };
