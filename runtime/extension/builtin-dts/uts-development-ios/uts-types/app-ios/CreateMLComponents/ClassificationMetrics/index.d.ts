import * as CoreML from 'CoreML';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export class ClassificationMetrics<Label>{
    accuracy: Swift.Double
    /**
     * @paramLabel _
     * @paramLabel _
     */
    constructor<Label = Predicted.Element, Predicted, Correct>(param1: Predicted, param2: Correct);
    /**
     * @paramLabel _
     */
    constructor<Label, S, Inner>(param1: S);
    makeConfusionMatrix<Label>(): CoreML.MLShapedArray<Swift.Float>;
    /**
     * @paramLabel label
     */
    precisionScore<Label>(label: Label): Swift.Double;
    /**
     * @paramLabel label
     */
    recallScore<Label>(label: Label): Swift.Double;
}