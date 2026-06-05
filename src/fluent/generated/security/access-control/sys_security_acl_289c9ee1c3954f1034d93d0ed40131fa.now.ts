import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['289c9ee1c3954f1034d93d0ed40131fa'],
    description:
        'Allow delete for records in x_1397649_hp_hou_1_test_table, for users with role x_1397649_hp_hou_1.test_table_user.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'delete',
    roles: ['x_1397649_hp_hou_1.test_table_user'],
    table: 'x_1397649_hp_hou_1_test_table',
})
