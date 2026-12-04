import SetSelectionArguments from '../../../../androidx/core/view/accessibility/AccessibilityViewCommand/SetSelectionArguments';
import CommandArguments from '../../../../androidx/core/view/accessibility/AccessibilityViewCommand/CommandArguments';
import MoveHtmlArguments from '../../../../androidx/core/view/accessibility/AccessibilityViewCommand/MoveHtmlArguments';
import MoveWindowArguments from '../../../../androidx/core/view/accessibility/AccessibilityViewCommand/MoveWindowArguments';
import SetTextArguments from '../../../../androidx/core/view/accessibility/AccessibilityViewCommand/SetTextArguments';
import ScrollToPositionArguments from '../../../../androidx/core/view/accessibility/AccessibilityViewCommand/ScrollToPositionArguments';
import MoveAtGranularityArguments from '../../../../androidx/core/view/accessibility/AccessibilityViewCommand/MoveAtGranularityArguments';
import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
import SetProgressArguments from '../../../../androidx/core/view/accessibility/AccessibilityViewCommand/SetProgressArguments';
export default interface AccessibilityViewCommand {
    static SetSelectionArguments: typeof SetSelectionArguments;
    static CommandArguments: typeof CommandArguments;
    static MoveHtmlArguments: typeof MoveHtmlArguments;
    static ScrollToPositionArguments: typeof ScrollToPositionArguments;
    static MoveWindowArguments: typeof MoveWindowArguments;
    static SetProgressArguments: typeof SetProgressArguments;
    static MoveAtGranularityArguments: typeof MoveAtGranularityArguments;
    static SetTextArguments: typeof SetTextArguments;
    perform(param0: View, param1: CommandArguments): boolean;
}
