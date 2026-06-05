import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '18184679c8074ae787f67860b93419b9'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '750ba9a2c91b414688ef62577a72038b'
                    }
                }
                composite: [
                    {
                        table: 'sys_user_role'
                        id: '50730169c3550f1034d93d0ed401312b'
                        key: {
                            name: 'x_1397649_hp_hou_1.user'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '9c730169c3550f1034d93d0ed4013110'
                        key: {
                            name: 'x_1397649_hp_hou_1.admin'
                        }
                    },
                ]
            }
        }
    }
}
