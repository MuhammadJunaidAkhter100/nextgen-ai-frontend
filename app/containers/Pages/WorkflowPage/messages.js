/*
 * Blank Page Messages
 *
 * This contains all the text for the Agent Page.
 */
import { defineMessages } from 'react-intl';

export const scope = 'boilerplate.containers.Agent';

export default defineMessages({
  title: {
    id: `${scope}.title`,
    defaultMessage: 'Name of Agent Workflow',
  },
  paperTitle: {
    id: `${scope}.paper.title`,
    defaultMessage: 'Name of Agent Workflow',
  },
  paperSubtitle: {
    id: `${scope}.paper.subtitle`,
    defaultMessage: 'Back to workflow',
  },
  content: {
    id: `${scope}.paper.content`,
    defaultMessage: 'Content',
  },
});
