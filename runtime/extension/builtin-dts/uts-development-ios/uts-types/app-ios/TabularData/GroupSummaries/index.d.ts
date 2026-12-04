import * as TabularData from 'TabularData';
import * as Swift from 'Swift';

export interface GroupSummaries<GroupSummaries> extends CustomStringConvertible{
    /**
     * A text representation of the group summaries.
     */
    description: Swift.String
    /**
     * Generates a text representation of the group summaries.
     * @paramLabel options
     */
    description<GroupSummaries>(options: TabularData.FormattingOptions): Swift.String;
}