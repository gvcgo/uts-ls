import LeadingMarginSpan from '../../../../android/text/style/LeadingMarginSpan';
import WrapTogetherSpan from '../../../../android/text/style/WrapTogetherSpan';
import Class from '../../../../java/lang/Class';
export default interface LeadingMarginSpan2 extends LeadingMarginSpan, WrapTogetherSpan {
    getLeadingMarginLineCount(): number;
}
