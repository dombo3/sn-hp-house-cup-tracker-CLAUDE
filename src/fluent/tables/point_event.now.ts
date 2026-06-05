import { Table, ReferenceColumn, IntegerColumn, StringColumn, DateColumn } from '@servicenow/sdk/core'

// Point Event table – one row per points award/deduction against a house.
// The exported variable name MUST match the `name` property exactly (Fluent requirement).
export const x_1397649_hp_hou_1_point_event = Table({
    name: 'x_1397649_hp_hou_1_point_event',
    label: 'Point Event',
    display: 'reason', // show the reason as the record's display value
    schema: {
        // The house the points apply to. Required reference to the House table.
        // The reference table is defined locally in this project, so no escaping is needed.
        house: ReferenceColumn({
            label: 'House',
            referenceTable: 'x_1397649_hp_hou_1_house',
            mandatory: true,
            // When a house is deleted, also delete its point events (no orphans).
            cascadeRule: 'cascade',
        }),

        // Points awarded. Required. Negative values are allowed (deductions).
        points: IntegerColumn({
            label: [
                {
                    hint: 'Can be negative (deductions allowed)',
                    label: 'Points',
                    plural: 'Points',
                },
            ],
            mandatory: true,
        }),

        // Why the points were awarded/deducted. Required.
        reason: StringColumn({ label: 'Reason', maxLength: 255, mandatory: true }),

        // Who awarded the points, e.g. a professor's name.
        awarded_by: StringColumn({ label: 'Awarded By', maxLength: 100 }),

        // Date of the event. Defaults to today via a dynamic default value script.
        event_date: DateColumn({ label: 'Event Date', default: 'javascript:gs.now()' }),
    },
    index: [
        {
            name: 'index',
            unique: false,
            element: 'house',
        },
    ],
    actions: ['read', 'update', 'delete', 'create'],
    allowWebServiceAccess: true,
    attributes: {
        // Required for cross-scope REST Table API access (avoids 403 "Failed API level ACL Validation").
        enforce_dot_walk_cross_scope_access: true,
    },
})
