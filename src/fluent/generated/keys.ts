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
                        table: 'sys_documentation'
                        id: '166546869b1442e7b11e5578f80d3ec3'
                        key: {
                            name: 'x_1397649_hp_hou_1_house'
                            element: 'crest_color'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '1793336d2e2b4099b3e2865328fd47f4'
                        key: {
                            logical_table_name: 'x_1397649_hp_hou_1_point_event'
                            col_name_string: 'house'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '189c9ee1c3954f1034d93d0ed40131bf'
                        key: {
                            sys_security_acl: 'dc9c9ee1c3954f1034d93d0ed40131b1'
                            sys_user_role: {
                                id: 'f78c1ee1c3954f1034d93d0ed4013133'
                                key: {
                                    name: 'x_1397649_hp_hou_1.test_table_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1fb2da59f10c4e00b4bcac6285a177f9'
                        key: {
                            name: 'x_1397649_hp_hou_1_house'
                            element: 'total_points'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '209c9ee1c3954f1034d93d0ed40131ea'
                        key: {
                            sys_security_acl: 'e49c9ee1c3954f1034d93d0ed40131dc'
                            sys_user_role: {
                                id: 'f78c1ee1c3954f1034d93d0ed4013133'
                                key: {
                                    name: 'x_1397649_hp_hou_1.test_table_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '250d9a7c87884081a29f81dca892d205'
                        key: {
                            name: 'x_1397649_hp_hou_1_point_event'
                            element: 'event_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '389cdee1c3954f1034d93d0ed401314c'
                        key: {
                            name: 'x_1397649_hp_hou_1_test_table'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '44ed9ea5c3954f1034d93d0ed40131d4'
                        key: {
                            sys_security_acl: '0c0796a5c3554f1034d93d0ed4013185'
                            sys_user_role: {
                                id: '9c730169c3550f1034d93d0ed4013110'
                                key: {
                                    name: 'x_1397649_hp_hou_1.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '45e3ec7e919e402dbe956b1cb0773b94'
                        key: {
                            name: 'x_1397649_hp_hou_1_house'
                            element: 'crest_color'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '4a46fa3027a147ebba13577be09a9290'
                        key: {
                            name: 'x_1397649_hp_hou_1_test_table'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4a951f8291744bf19dc92bf00c7765aa'
                        key: {
                            name: 'x_1397649_hp_hou_1_point_event'
                            element: 'points'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '50730169c3550f1034d93d0ed401312b'
                        key: {
                            name: 'x_1397649_hp_hou_1.user'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5705f364dae943b99db9c8015edcc632'
                        key: {
                            name: 'x_1397649_hp_hou_1_point_event'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '63c14ed8aab14121b29c79bd0a6b1f5e'
                        key: {
                            name: 'x_1397649_hp_hou_1_house'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6848890bcde54f39ad32620bf552cec5'
                        key: {
                            name: 'x_1397649_hp_hou_1_house'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '6ac18cebbc564ac99fe6bae19f0137f0'
                        key: {
                            name: 'x_1397649_hp_hou_1_house'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6b35d0c295f446d7ae9faa91082f6d7b'
                        key: {
                            name: 'x_1397649_hp_hou_1_point_event'
                            element: 'points'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '7c7bbe19d46444438c817215f1df8c91'
                        key: {
                            name: 'x_1397649_hp_hou_1_point_event'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7fd418dd0e6f4cbf9c55f83e790ef764'
                        key: {
                            name: 'x_1397649_hp_hou_1_point_event'
                            element: 'reason'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '805e5ae5c3954f1034d93d0ed40131ea'
                        key: {
                            sys_security_acl: 'be4e9229c3954f1034d93d0ed40131a4'
                            sys_user_role: {
                                id: '9c730169c3550f1034d93d0ed4013110'
                                key: {
                                    name: 'x_1397649_hp_hou_1.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '859cdee1c3954f1034d93d0ed40131c7'
                        key: {
                            name: 'x_1397649_hp_hou_1_test_table'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8edde865caf34c1896182c4ff9c84312'
                        key: {
                            name: 'x_1397649_hp_hou_1_point_event'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8ee10c551834412c8c274a95ade92002'
                        key: {
                            name: 'x_1397649_hp_hou_1_house'
                            element: 'head_of_house'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '95b81c07fa9d46fcb5249127cd69681f'
                        key: {
                            name: 'x_1397649_hp_hou_1_house'
                            element: 'head_of_house'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9ba3c2b0594b4f2781c588267838d36f'
                        key: {
                            name: 'x_1397649_hp_hou_1_house'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '9c730169c3550f1034d93d0ed4013110'
                        key: {
                            name: 'x_1397649_hp_hou_1.admin'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9f3c7bb341df419882c3f4a460434925'
                        key: {
                            name: 'x_1397649_hp_hou_1_point_event'
                            element: 'house'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ac635b82137d42e890221297ceb4d16d'
                        key: {
                            name: 'x_1397649_hp_hou_1_point_event'
                            element: 'house'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b54d622fba2048258bb428fc554b7bb6'
                        key: {
                            name: 'x_1397649_hp_hou_1_point_event'
                            element: 'awarded_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b58e5e29c3954f1034d93d0ed40131c4'
                        key: {
                            sys_security_acl: 'dc8eda29c3954f1034d93d0ed40131d9'
                            sys_user_role: {
                                id: '9c730169c3550f1034d93d0ed4013110'
                                key: {
                                    name: 'x_1397649_hp_hou_1.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b66a5f7dca1648f0a60f75cb3e399b0c'
                        key: {
                            name: 'x_1397649_hp_hou_1_house'
                            element: 'total_points'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b99ac62a8c924cc290c40e89851e6ff5'
                        key: {
                            name: 'x_1397649_hp_hou_1_point_event'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c2cd9ea5c3954f1034d93d0ed40131b5'
                        deleted: true
                        key: {
                            sys_security_acl: '0c0796a5c3554f1034d93d0ed4013185'
                            sys_user_role: {
                                id: 'f78c1ee1c3954f1034d93d0ed4013133'
                                key: {
                                    name: 'x_1397649_hp_hou_1.test_table_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c4a4bc6166b04327ba4aaca83c6da1bb'
                        key: {
                            name: 'x_1397649_hp_hou_1_house'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c717daa5c3554f1034d93d0ed401318d'
                        deleted: true
                        key: {
                            sys_security_acl: '0c0796a5c3554f1034d93d0ed4013185'
                            sys_user_role: {
                                id: '2831a114c611228501d4ea6c309d626d'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd09c9ee1c3954f1034d93d0ed4013193'
                        key: {
                            sys_security_acl: '409c9ee1c3954f1034d93d0ed4013179'
                            sys_user_role: {
                                id: 'f78c1ee1c3954f1034d93d0ed4013133'
                                key: {
                                    name: 'x_1397649_hp_hou_1.test_table_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'd206c7acbad24fa48b25124f80275c4a'
                        key: {
                            name: 'x_1397649_hp_hou_1_house'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd9d87ed3bc7b411ab37b4510a717a2e8'
                        key: {
                            name: 'x_1397649_hp_hou_1_point_event'
                            element: 'awarded_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e35aa03d51aa4e8ab0314906030d0671'
                        key: {
                            name: 'x_1397649_hp_hou_1_point_event'
                            element: 'reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ec9cdee1c3954f1034d93d0ed4013120'
                        key: {
                            sys_security_acl: '289c9ee1c3954f1034d93d0ed40131fa'
                            sys_user_role: {
                                id: 'f78c1ee1c3954f1034d93d0ed4013133'
                                key: {
                                    name: 'x_1397649_hp_hou_1.test_table_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'f78c1ee1c3954f1034d93d0ed4013133'
                        key: {
                            name: 'x_1397649_hp_hou_1.test_table_user'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f81e5ae5c3954f1034d93d0ed40131fa'
                        key: {
                            sys_security_acl: 'e30e5ea5c3954f1034d93d0ed4013169'
                            sys_user_role: {
                                id: '9c730169c3550f1034d93d0ed4013110'
                                key: {
                                    name: 'x_1397649_hp_hou_1.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fe9b8849f9874c0f8ed8db42db41d490'
                        key: {
                            name: 'x_1397649_hp_hou_1_test_table'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ff414fd17979443c8a0cf13f5da0667b'
                        key: {
                            name: 'x_1397649_hp_hou_1_point_event'
                            element: 'event_date'
                        }
                    },
                ]
            }
        }
    }
}
