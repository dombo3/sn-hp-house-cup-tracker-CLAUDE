import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['e49c9ee1c3954f1034d93d0ed40131dc'],
    description:
        'Allow write for records in x_1397649_hp_hou_1_test_table, for users with role x_1397649_hp_hou_1.test_table_user.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'write',
    roles: ['x_1397649_hp_hou_1.test_table_user'],
    table: 'x_1397649_hp_hou_1_test_table',
})
