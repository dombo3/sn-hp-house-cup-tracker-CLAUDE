import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['0c0796a5c3554f1034d93d0ed4013185'],
    description: 'Allow read for records in x_1397649_hp_hou_1_house, for users with role x_1397649_hp_hou_1.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'read',
    roles: ['x_1397649_hp_hou_1.admin'],
    table: 'x_1397649_hp_hou_1_house',
})
