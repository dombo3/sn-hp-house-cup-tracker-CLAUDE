import { Table, StringColumn, IntegerColumn } from '@servicenow/sdk/core'

// House table – one row per Hogwarts house.
// The exported variable name MUST match the `name` property exactly (Fluent requirement).
export const x_1397649_hp_hou_1_house = Table({
    name: 'x_1397649_hp_hou_1_house',
    label: 'House',
    display: 'name', // show the house name as the record's display value
    schema: {
        // Name of the house, e.g. "Gryffindor". Required.
        name: StringColumn({ label: 'Name', maxLength: 100, mandatory: true }),

        // Crest color as a hex code, e.g. "#740001". 7 chars covers "#rrggbb".
        crest_color: StringColumn({
            label: [
                {
                    hint: 'Hex code, e.g. #740001',
                    label: 'Crest Color',
                    plural: 'Crest Colors',
                },
            ],
            maxLength: 7,
        }),

        // Running total of awarded points. Read-only in the UI (maintained by the
        // "Update House Total Points" business rule), but still writable server-side via GlideRecord.
        total_points: IntegerColumn({ label: 'Total Points', default: 0, readOnly: false }),

        // Head of house, e.g. "Professor McGonagall".
        head_of_house: StringColumn({ label: 'Head of House', maxLength: 100 }),
    },
    actions: ['read', 'update', 'delete', 'create'],
    allowWebServiceAccess: true,
    allowClientScripts: true,
    allowNewFields: true,
    allowUiActions: true,
    attributes: {
        enforce_dot_walk_cross_scope_access: true,
    },
})
