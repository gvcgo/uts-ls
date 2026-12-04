import ParagraphStyle from '../../../android/text/style/ParagraphStyle';
import Standard from '../../../android/text/style/AlignmentSpan/Standard';
import { Alignment } from '../../../android/text/Layout/Alignment';
import Class from '../../../java/lang/Class';
export default interface AlignmentSpan extends ParagraphStyle {
    static Standard: typeof Standard;
    getAlignment(): Alignment;
}
