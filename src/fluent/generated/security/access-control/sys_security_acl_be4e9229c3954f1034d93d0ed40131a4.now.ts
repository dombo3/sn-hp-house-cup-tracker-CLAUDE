import { Acl } from '@servicenow/sdk/core'

Acl({
    $id: Now.ID['be4e9229c3954f1034d93d0ed40131a4'],
    description: 'Allow write for records in x_1397649_hp_hou_1_house, for users with role x_1397649_hp_hou_1.admin.',
    localOrExisting: 'Existing',
    type: 'record',
    operation: 'write',
    roles: ['x_1397649_hp_hou_1.admin'],
    table: 'x_1397649_hp_hou_1_house',
})
