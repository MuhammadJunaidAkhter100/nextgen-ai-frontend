import React, { useContext } from 'react';

import { PropTypes } from 'prop-types';
import { Routes, Route, Navigate } from 'react-router-dom';

import { ReactFlowProvider } from 'reactflow';
import Dashboard from '../Templates/Dashboard';
import { ThemeContext } from './ThemeWrapper';
import {
	DashboardPage,
	WorkflowPage,
	AgentPage,
	Error,
	NotFound,
	Form,
	CallLogsPage,
	Table,
	Parent,
	UserProfile,
	OverviewPage,
	AgentCreationPage,
	Agents,
	AgentWorkflowsPage,
	AgentWorkflowPage,
	ResellerPage,
	TeamSettings,
	TeamCalendar,
	TeamUsers,
	TeamSelection,
	TeamCreate,
	AgentWorkflowManagement,
	AgentWorkflowTemplates,
	KnowledgeBase,
	AddKnowledgeBase,
	AgentSettingMasterCreation,
	AgentMasterSetting,
	AgentsSettingPurchasePhoneNumbers,
	PhoneCalls,
	SmsMessaging,
	EmailConfiguration,
	Contacts,
	BlockNumbers,
	WorkflowTriggers,
	WorkflowBuilder,
	Billing,
	CallsList,
	Subcription,
	CreditHistory,
	TransactionsHistory,
	IntegrationPage,
	TeamNotification,
	PhoneNumbers,
	BuyPhoneNumbers,
	ResellerSettings,
	ResellerNotifications,
	ResellerClientPlans,
	UsersManagement,
	TeamsManagement,
	ResellerManagement,
	PlansManagement,
	ResellerPlansManagement,
	ManageAllClientsPlans,
	ConversationLogs,
} from '../pageListAsync';

import 'reactflow/dist/style.css';

const Application = (props) => {
	const { history } = props;
	const changeMode = useContext(ThemeContext);
	return (
		<Dashboard history={history} changeMode={changeMode}>
			<Routes>
				<Route path='*' element={<NotFound />} />

				{/* Home */}
				<Route exact path='/' element={<OverviewPage />} />

				{/* Conversation Pages */}
				<Route path='/conversations' element={<CallsList />} />

				{/* Agents Pages */}
				<Route path='/agents' element={<Agents />} />
				<Route path='/agents/:agentid' element={<AgentCreationPage />} />
				<Route path='/agents/creation' element={<AgentCreationPage />} />
				<Route
					path='/agents/:agentid/workflows'
					element={<AgentWorkflowsPage />}
				/>
				<Route
					path='/agents/workflows/management'
					element={<AgentWorkflowManagement />}
				/>
				<Route
					path='/agents/workflow_templates'
					element={<AgentWorkflowTemplates />}
				/>
				<Route
					path='/knowledge_base'
					element={<KnowledgeBase />}
				/>
				<Route
					path='/agents/add_knowledge_base/:teamId'
					element={<AddKnowledgeBase />}
				/>
				<Route
					path='/agents/agents_master_setting'
					element={<AgentSettingMasterCreation />}
				/>
				<Route
					path='/agents/agentMasterSetting/:id'
					element={<AgentMasterSetting />}
				/>
				<Route
					path='/agents/sms_configuration'
					element={<SmsMessaging />}
				/>
				<Route
					path='/agents/email_configuration'
					element={<EmailConfiguration />}
				/>
				<Route
					path='/agents/phone_calls'
					element={<PhoneCalls />}
				/>
				<Route
					path='/agents/calls_list'
					element={<CallsList />}
				/>
				<Route
					path='/agents/purchase_phone_numbers'
					element={<AgentsSettingPurchasePhoneNumbers />}
				/>
				<Route
					path='/agents/workflows/triggers'
					element={<WorkflowTriggers />}
				/>
				<Route path='/agents/workflows/builder' element={<WorkflowBuilder />} />

				{/* Contacts Pages */}
				<Route path='/contacts' element={<Contacts />} />
				<Route path='/pricing' element={<Subcription />} />
				<Route path='/contacts/blocked' element={<BlockNumbers />} />
				<Route path='/contacts/conversation_logs' element={<ConversationLogs />} />

				{/* Team Pages */}
				<Route path='/team' element={<TeamSelection />} />
				<Route path='/team/create' element={<TeamCreate />} />
				<Route path='/team/users' element={<TeamUsers />} />
				<Route path='/team/phone_numbers' element={<AgentsSettingPurchasePhoneNumbers />} />
				<Route
					path='/team/phone_numbers/purchase'
					element={<BuyPhoneNumbers />}
				/>
				<Route path='/team/settings' element={<TeamSettings />} />
				<Route path='/team/notifications' element={<TeamNotification />} />
				<Route path='/team/calendar' element={<TeamCalendar />} />
				<Route path='/team/billing' element={<Billing />} />
				<Route path='/team/billing/credit_history' element={<CreditHistory />} />
				<Route path='team/billing/transactions_history' element={<TransactionsHistory />} />
				<Route path='/team/integrations' element={<IntegrationPage />} />

				{/* Reseller Pages */}
				<Route path='/reseller' element={<ResellerPage />} />
				<Route path='/reseller/settings' element={<ResellerSettings />} />
				<Route path='/reseller/notifications' element={<ResellerNotifications />} />
				<Route path='/reseller/client_plans' element={<ResellerClientPlans />} />

				{/* Admin */}
				<Route path='/management/manage_users' element={<UsersManagement />} />
				<Route path='/management/manage_teams' element={<TeamsManagement />} />
				<Route path='/management/manage_reseller' element={<ResellerManagement />} />
				<Route path="/management/plans" element={<Navigate to="/app/management/plans/master_plans" replace />} />
				<Route path='/management/plans/master_plans' element={<PlansManagement />} />
				<Route path='/management/plans/reseller_plans' element={<ResellerPlansManagement />} />
				<Route path='/management/plans/all_client_plans' element={<ManageAllClientsPlans />} />


				{/* ==== Note: These below routes are extra pages please remove these if they are not in use ==== */}
				<Route path='/pages/dashboard' element={<DashboardPage />} />
				<Route path='/pages/form' element={<Form />} />
				<Route path='/pages/table' element={<Table />} />
				<Route path='/pages/page-list' element={<Parent />} />
				<Route path='/pages/pages/not-found' element={<NotFound />} />
				<Route path='/pages/pages/error' element={<Error />} />
				<Route exact path='/pages/agent-table' element={<AgentPage />} />
				{/* <Route path="/app/pages/agent/:agentid/workflow" element={<AgentWorkflowPage />} /> */}
				{/* <Route
					path='/pages/workflow/:agentid?'
					element={<AgentWorkflowPage />}
				/> */}
				{/* <Route path="/app/pages/agent/:agentid/workflow" element={<AgentWorkflowPage />} /> */}
				<Route
					path='/pages/workflow/:agentid?'
					element={
						<ReactFlowProvider>
							<AgentWorkflowPage />
						</ReactFlowProvider>
					}
				/>
				<Route path='/pages/user-profile' element={<UserProfile />} />
			</Routes>
		</Dashboard>
	);
};

Application.propTypes = {
	history: PropTypes.object.isRequired,
};

export default Application;
