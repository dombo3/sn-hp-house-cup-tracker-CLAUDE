import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['e30e5ea5c3954f1034d93d0ed4013169'],
    description: 'Allow create for records in x_1397649_hp_hou_1_house, for users with role x_1397649_hp_hou_1.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'create',
    roles: ['x_1397649_hp_hou_1.admin'],
    table: 'x_1397649_hp_hou_1_house',
})
