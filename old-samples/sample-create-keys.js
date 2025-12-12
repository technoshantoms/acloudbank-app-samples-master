

const {
    key, PrivateKey, Login
} = require('@revolutionpopuli/revpopjs');

function sample_create_keys() {
    const seed = "THIS IS A TERRIBLE BRAINKEY SEED WORD SEQUENCE";
    const seed_norm = key.normalize_brainKey(seed);
    const pkey = PrivateKey.fromSeed(seed_norm);
    const pkey0 = key.get_brainPrivateKey(seed_norm, 0);
    const pkey1 = key.get_brainPrivateKey(seed_norm, 1);
    
    console.log(`\nPrivate key: ${pkey.toWif()}`);
    console.log(`Public key : ${pkey.toPublicKey().toString()}\n`);
    console.log(`\nPrivate key: ${pkey0.toWif()}`);
    console.log(`Public key : ${pkey0.toPublicKey().toString()}\n`);
    console.log(`\nPrivate key: ${pkey1.toWif()}`);
    console.log(`Public key : ${pkey1.toPublicKey().toString()}\n`);
    
    // Generate keys by Login
    let roles = Login.get("roles");
    console.log(`Roles: ${JSON.stringify(roles)}`);
    let { privKeys, pubKeys } = Login.generateKeys("someaccountname", "somereallylongpassword", null, "RVP");
    console.log(`Private keys: ${JSON.stringify(Object.keys(privKeys).map(keyName => privKeys[keyName].toWif()))}`);
    console.log(`Public keys: ${JSON.stringify(Object.keys(pubKeys).map(keyName => pubKeys[keyName].toString()))}`);
}

exports.sample_create_keys = sample_create_keys;

if (require.main === module) {
    const { run_func } = require('../index');
    run_func(sample_create_keys);
}
