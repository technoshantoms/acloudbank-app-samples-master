

const { key } = require('@revolutionpopuli/revpopjs');

function create_common_account_keys(brain_key) {
    let account_keys = {};
    account_keys.owner = key.get_brainPrivateKey(brain_key, 0);
    account_keys.active = key.get_brainPrivateKey(account_keys.owner.toWif(), 0);
    account_keys.memo = key.get_brainPrivateKey(account_keys.active.toWif(), 0);
    return account_keys;
}

exports.create_common_account_keys = create_common_account_keys;
