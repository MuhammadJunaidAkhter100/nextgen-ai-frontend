/* eslint-disable */

import React from 'react';
import Loading from 'enl-components/Loading';
import loadable from '../utils/loadable';

export const DashboardPage = loadable(() => import('./Pages/Dashboard'), {
	fallback: <Loading />,
});

export const CallLogsPage = loadable(() => import('./Pages/CallLogs'), {
	fallback: <Loading />,
});

export const ResellerPage = loadable(() => import('./Pages/Reseller'), {
	fallback: <Loading />,
});

export const TeamSettings = loadable(() => import('./Pages/TeamSettings'), {
	fallback: <Loading />,
});

export const TeamSelection = loadable(() => import('./Pages/TeamSelection'), {
	fallback: <Loading />,
});

export const TeamCreate = loadable(() => import('./Pages/TeamCreate'), {
	fallback: <Loading />,
});

export const TeamCalendar = loadable(() => import('./Pages/TeamCalendar'), {
	fallback: <Loading />,
});

export const TeamUsers = loadable(() => import('./Pages/TeamUsers'), {
	fallback: <Loading />,
});

export const OverviewPage = loadable(() => import('./Pages/Overview'), {
	fallback: <Loading />,
});
export const Table = loadable(() => import('./Pages/Table/BasicTable'), {
	fallback: <Loading />,
});
export const Form = loadable(() => import('./Pages/Forms/ReduxForm'), {
	fallback: <Loading />,
});

export const LoginFullstack = loadable(
	() => import('./Pages/UsersFullstack/Login'),
	{
		fallback: <Loading />,
	}
);

export const RegisterFullstack = loadable(
	() => import('./Pages/UsersFullstack/Register'),
	{
		fallback: <Loading />,
	}
);

export const ResetPasswordFullstack = loadable(
	() => import('./Pages/UsersFullstack/ResetPassword'),
	{
		fallback: <Loading />,
	}
);

export const Login = loadable(() => import('./Pages/Users/Login'), {
	fallback: <Loading />,
});

export const Register = loadable(() => import('./Pages/Users/Register'), {
	fallback: <Loading />,
});

export const ResetPassword = loadable(
	() => import('./Pages/Users/ResetPassword'),
	{
		fallback: <Loading />,
	}
);

export const UserProfile = loadable(() => import('./Pages/UserProfile'), {
	fallback: <Loading />,
});

export const ComingSoon = loadable(() => import('./Pages/ComingSoon'), {
	fallback: <Loading />,
});

export const WorkflowPage = loadable(() => import('./Pages/WorkflowPage'), {
	fallback: <Loading />,
});

export const AgentPage = loadable(() => import('./Pages/AgentPage'), {
	fallback: <Loading />,
});

export const Agents = loadable(() => import('./Pages/Agents'), {
	fallback: <Loading />,
});

export const AgentCreationPage = loadable(
	() => import('./Pages/AgentCreation'),
	{
		fallback: <Loading />,
	}
);

export const AgentWorkflowsPage = loadable(
	() => import('./Pages/AgentWorkflows'),
	{
		fallback: <Loading />,
	}
);

export const AgentWorkflowPage = loadable(
	() => import('./Pages/AgentWorkflowManagement'),
	{
		fallback: <Loading />,
	}
);
export const KnowledgeBase = loadable(
	() => import('./Pages/AgentSetting/KnowledgeBase/index'),
	{
		fallback: <Loading />,
	}
);
export const AddKnowledgeBase = loadable(
	() => import('./Pages/AgentSetting/KnowledgeBase/AddKnowledgeBase/Index'),
	{
		fallback: <Loading />,
	}
);

export const AgentSettingMasterCreation = loadable(
	() => import('./Pages/AgentSetting/Components/AgentSettingCreation'),
	{
		fallback: <Loading />,
	}
);
export const AgentMasterSetting = loadable(
	() => import('./Pages/AgentSetting/AgentMasterSetting/index'),
	{
		fallback: <Loading />,
	}
);
export const AgentsSettingPurchasePhoneNumbers = loadable(
	() => import('./Pages/AgentSetting/PhoneNumbers/PurchasedNumbers'),
	{
		fallback: <Loading />,
	}
);
export const SmsMessaging = loadable(
	() => import('./Pages/AgentSetting/Components/SMSmailing'),
	{
		fallback: <Loading />,
	}
);
export const EmailConfiguration = loadable(
	() => import('./Pages/AgentSetting/Components/EmailConfigration'),
	{
		fallback: <Loading />,
	}
);
export const PhoneCalls = loadable(
	() => import('./Pages/AgentSetting/Components/PhoneCalls'),
	{
		fallback: <Loading />,
	}
)
export const CallsList = loadable(
	() => import('./Pages/AgentSetting/CallsList/index'),
	{
		fallback: <Loading />,
	}
)
export const Subcription = loadable(
	() => import('./Pages/Subcription/Pricing'),
	{
		fallback: <Loading />,
	}
);

export const BlankPage = loadable(() => import('./Pages/BlankPage'), {
	fallback: <Loading />,
});

export const NotFound = loadable(() => import('./NotFound/NotFound'), {
	fallback: <Loading />,
});

export const Error = loadable(() => import('./Pages/Error'), {
	fallback: <Loading />,
});

export const Maintenance = loadable(() => import('./Pages/Maintenance'), {
	fallback: <Loading />,
});

export const Parent = loadable(() => import('./Parent'), {
	fallback: <Loading />,
});

export const NotFoundDedicated = loadable(
	() => import('./Pages/Standalone/NotFoundDedicated'),
	{
		fallback: <Loading />,
	}
);

export const AgentWorkflowManagement = loadable(
	() => import('./Pages/AgentWorkflowManagement'),
	{
		fallback: <Loading />,
	}
);

export const AgentWorkflowTemplates = loadable(
	() => import('./Pages/AgentWorkflowTemplates'),
	{
		fallback: <Loading />,
	}
);

export const WorkflowTriggers = loadable(
	() => import('./Pages/WorkflowTriggers'),
	{
		fallback: <Loading />,
	}
);

export const WorkflowBuilder = loadable(
	() => import('./Pages/WorkflowBuilder'),
	{
		fallback: <Loading />,
	}
);

export const Contacts = loadable(() => import('./Pages/Contacts'), {
	fallback: <Loading />,
});

export const BlockNumbers = loadable(() => import('./Pages/BlockNumbers'), {
	fallback: <Loading />,
});

export const Billing = loadable(() => import('./Pages/Billing'), {
	fallback: <Loading />,
});

export const CreditHistory = loadable(() => import('./Pages/Billing/CreditHistory'), {
	fallback: <Loading />,
});

export const TransactionsHistory = loadable(() => import('./Pages/Billing/TransactionsHistory'), {
	fallback: <Loading />,
});

export const IntegrationPage = loadable(() => import('./Pages/Integration'), {
	fallback: <Loading />,
});
export const TeamNotification = loadable(() => import('./Pages/TeamNotification'), {
	fallback: <Loading />,
});
export const PhoneNumbers = loadable(() => import('./Pages/PhoneNumbers'), {
	fallback: <Loading />,
});
export const BuyPhoneNumbers = loadable(() => import('./Pages/PhoneNumbers/BuyPhoneNumbers'), {
	fallback: <Loading />,
});
export const ResellerSettings = loadable(() => import('./Pages/ResellerSettings'), {
	fallback: <Loading />,
});
export const ResellerNotifications = loadable(() => import('./Pages/ResellerNotifications'), {
	fallback: <Loading />,
});
export const ResellerClientPlans = loadable(() => import('./Pages/ResellerClientPlans'), {
	fallback: <Loading />,
});
export const UsersManagement = loadable(() => import('./Pages/Admin/UsersManagement'), {
	fallback: <Loading />,
});
export const TeamsManagement = loadable(() => import('./Pages/Admin/TeamsManagement'), {
	fallback: <Loading />,
});
export const ResellerManagement = loadable(() => import('./Pages/Admin/ResellerManagement'), {
	fallback: <Loading />,
});
export const PlansManagement = loadable(() => import('./Pages/Admin/PlansManagement'), {
	fallback: <Loading />,
});
export const ResellerPlansManagement = loadable(() => import('./Pages/Admin/PlansManagement/ManageResellerPlans'), {
	fallback: <Loading />,
});
export const ManageAllClientsPlans = loadable(() => import('./Pages/Admin/PlansManagement/ManageAllClientsPlans'), {
	fallback: <Loading />,
});
export const ConversationLogs = loadable(() => import('./Pages/ConversationLogs'), {
	fallback: <Loading />,
});