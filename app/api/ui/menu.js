module.exports = [
	{
		key: 'overview',
		name: 'Overview',
		icon: 'dashboard',
		link: '/app',
		parent: true,
	},
	{
		key: 'conversations',
		name: 'Conversations',
		icon: 'question_answer',
		link: '/app/conversations',
		parent: true,
	},
	{
		key: 'agents',
		name: 'Agents',
		icon: 'support_agent',
		link: '/app/agents',
		parent: true,
	},
	{
		key: 'knowledgeBase',
		name: 'Knowledge Base',
		icon: 'settings',
		link: '/app/knowledge_base',
		parent: true,
	},
	// {
	// 	key: 'agentsV2',
	// 	name: 'Agents V2',
	// 	icon: 'support_agent',
	// 	link: '/app/agents/agent_setting',
	// 	parent: true,
	// 	child: [
	// 		// {
	// 		// 	key: 'agentSettingCreation',
	// 		// 	name: 'Agent Setting Creation',
	// 		// 	link: '/app/agents/agents_master_setting',
	// 		// 	icon: 'settings',
	// 		// },
	// 		{
	// 			key: 'agentMasterSettingCreation',
	// 			name: 'Agent Master Setting',
	// 			link: '/app/agents/agentMasterSetting/:id',
	// 			icon: 'settings',
	// 		},
	// 		{
	// 			key: 'purchasePhoneNumber',
	// 			name: 'Phone Numbers',
	// 			link: '/app/agents/purchase_phone_numbers',
	// 			icon: 'contact_phone',
	// 		},
	// 		{
	// 			key: 'callsList',
	// 			name: 'Calls List',
	// 			link: '/app/agents/calls_list',
	// 			icon: 'contact_phone',
	// 		},
	// 	]
	// },
	// {
	// 	key: 'contacts',
	// 	keyParent: 'contacts',
	// 	name: 'Contacts',
	// 	link: '/app/contacts',
	// 	icon: 'contacts',
	// 	parent: true,
	// 	child: [
	// 		{
	// 			key: 'blocked',
	// 			name: 'Blocked',
	// 			icon: 'block',
	// 			link: '/app/contacts/blocked'
	// 		}
	// 	]
	// },
	{
		key: 'team',
		keyParent: 'team',
		name: 'Team',
		link: '/app/team',
		icon: 'group',
		parent: true,
		child: [
			{
				key: 'users',
				name: 'Users',
				icon: 'supervised_user_circle',
				link: '/app/team/users'
			},
			{
				key: 'phone_numbers',
				name: 'Phone Numbers',
				icon: 'contact_phone',
				link: '/app/team/phone_numbers'
			},
			{
				key: 'settings',
				name: 'Settings',
				icon: 'settings',
				link: '/app/team/settings'
			},
			{
				key: 'notifications',
				name: 'Notifications',
				icon: 'notifications',
				link: '/app/team/notifications'
			},
			{
				key: 'calendar',
				name: 'Calendar',
				icon: 'calendar_today',
				link: '/app/team/calendar'
			},
			{
				key: 'billing',
				name: 'Billing',
				icon: 'credit_card',
				link: '/app/team/billing'
			},
			{
				key: 'integrations',
				name: 'Integrations',
				icon: 'dataset_linked',
				link: '/app/team/integrations'
			}
		]
	},
	{
		key: 'reseller',
		keyParent: 'reseller',
		name: 'Reseller',
		link: '/app/reseller',
		icon: 'co_present',
		parent: true,
		child: [
			{
				key: 'settings',
				name: 'Settings',
				icon: 'settings',
				link: '/app/reseller/settings'
			},
			{
				key: 'notifications',
				name: 'Notifications',
				icon: 'notifications',
				link: '/app/reseller/notifications'
			},
			// {
			// 	key: 'billing',
			// 	name: 'Billing',
			// 	icon: 'credit_card',
			// 	link: '/app/reseller/billing'
			// },
			{
				key: 'client_plans',
				name: 'Client Plans',
				icon: 'widgets',
				link: '/app/reseller/client_plans'
			},
		]
	},
	{
		key: 'management',
		keyParent: 'management',
		name: 'Management',
		icon: 'settings',
		link: '/app/management/manage_users',
		parent: true,
		child: [
			{
				key: 'users',
				name: 'Manage Users',
				icon: 'group',
				link: '/app/management/manage_users',
			},
			{
				key: 'teams',
				name: 'Manage Teams',
				icon: 'groups',
				link: '/app/management/manage_teams',
			},
			{
				key: 'reseller',
				name: 'Manage Reseller',
				icon: 'account_tree',
				link: '/app/management/manage_reseller',
			},
			{
				key: 'plans',
				name: 'Manage Plans',
				icon: 'widgets',
				link: '/app/management/plans',
				childItem: true,
				child: [
					{
						key: 'master_plans',
						name: 'Master Plans',
						icon: 'card_membership',
						link: '/app/management/plans/master_plans',
					},
					{
						key: 'reseller_plans',
						name: 'Reseller Plans',
						icon: 'card_membership',
						link: '/app/management/plans/reseller_plans',
					},
					{
						key: 'all_client_plans',
						name: 'All Client Plans',
						icon: 'card_membership',
						link: '/app/management/plans/all_client_plans',
					},
				]
			},
		]
	},
	{
		key: 'Pricing',
		name: 'Pricing',
		icon: 'dashboard',
		link: '/app/pricing',
		parent: true,
	},
	// {
	//   key: 'voice',
	//   name: 'Voice',
	//   link: '/app/voice',
	//   icon: 'record_voice_over',
	//   parent: true,
	// },
	// {
	//   key: 'workflows',
	//   name: 'Workflows',
	//   link: '/app/workflows',
	//   icon: 'account_tree',
	//   parent: true,
	// },
	// {
	//   key: 'account_page',
	//   name: 'Auth Page',
	//   icon: 'account_box',
	//   child: [
	//     {
	//       key: 'account_page',
	//       name: 'Sttaic Auth Page',
	//       title: true,
	//     },
	//     {
	//       key: 'login',
	//       name: 'Login',
	//       icon: 'account_box',
	//       link: '/login'
	//     },
	//     {
	//       key: 'register',
	//       name: 'Register',
	//       icon: 'border_color',
	//       link: '/register'
	//     },
	//     {
	//       key: 'reset',
	//       name: 'Reset Password',
	//       icon: 'undo',
	//       link: '/reset-password'
	//     },
	//     {
	//       key: 'account_page_firebase',
	//       name: 'Firebase Auth Page',
	//       title: true,
	//     },
	//     {
	//       key: 'login',
	//       name: 'Login',
	//       icon: 'account_box',
	//       link: '/login-firebase'
	//     },
	//     {
	//       key: 'register',
	//       name: 'Register',
	//       icon: 'border_color',
	//       link: '/register-firebase'
	//     },
	//     {
	//       key: 'reset',
	//       name: 'Reset Password',
	//       icon: 'undo',
	//       link: '/reset-password-firebase'
	//     },
	//   ]
	// },
	// {
	//   key: 'pages',
	//   name: 'Pages',
	//   icon: 'important_devices',
	//   child: [
	//     {
	//       key: 'other_page',
	//       name: 'Welcome Page',
	//       title: true,
	//     },
	//     {
	//       key: 'blank',
	//       name: 'Blank Page',
	//       icon: 'video_label',
	//       link: '/app'
	//     },
	//     {
	//       key: 'generic_page',
	//       name: 'Generic',
	//       title: true,
	//     },
	//     {
	//       key: 'dashboard',
	//       name: 'Dashboard',
	//       icon: 'settings_brightness',
	//       link: '/app/pages/dashboard'
	//     },
	//     {
	//       key: 'forms',
	//       name: 'Form',
	//       link: '/app/pages/form',
	//       icon: 'ballot',
	//     },
	//     {
	//       key: 'tables',
	//       name: 'Table',
	//       icon: 'grid_on',
	//       link: '/app/pages/table'
	//     },
	//     {
	//       key: 'maintenance',
	//       name: 'Maintenance',
	//       icon: 'settings',
	//       link: '/maintenance'
	//     },
	//     {
	//       key: 'coming_soon',
	//       name: 'Coming Soon',
	//       icon: 'polymer',
	//       link: '/coming-soon'
	//     },
	//   ]
	// },
	// {
	//   key: 'errors',
	//   name: 'Erros',
	//   icon: 'pets',
	//   child: [
	//     {
	//       key: 'errors',
	//       name: 'Errors',
	//       title: true,
	//     },
	//     {
	//       key: 'not_found_page',
	//       name: 'Not Found Page',
	//       icon: 'pets',
	//       link: '/app/pages/not-found'
	//     },
	//     {
	//       key: 'error_page',
	//       name: 'Error Page',
	//       icon: 'flash_on',
	//       link: '/app/pages/error'
	//     },
	//   ]
	// },
	// {
	//   key: 'menu_levels',
	//   name: 'Menu Levels',
	//   multilevel: true,
	//   icon: 'sort',
	//   child: [
	//     {
	//       key: 'level_1',
	//       name: 'Level 1',
	//       link: '/#'
	//     },
	//     {
	//       key: 'level_2',
	//       keyParent: 'menu_levels',
	//       name: 'Level 2',
	//       child: [
	//         {
	//           key: 'sub_menu_1',
	//           name: 'Sub Menu 1',
	//           link: '/#'
	//         },
	//         {
	//           key: 'sub_menu_2',
	//           name: 'Sub Menu 2',
	//           link: '/#'
	//         },
	//       ]
	//     },
	//   ]
	// }
];
