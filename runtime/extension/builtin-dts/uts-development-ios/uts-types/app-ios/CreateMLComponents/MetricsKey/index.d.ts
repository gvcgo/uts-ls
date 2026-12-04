import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export class MetricsKey{
    rawValue: Swift.String
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    static source: CreateMLComponents.MetricsKey
    static trainingAccuracy: CreateMLComponents.MetricsKey
    static validationAccuracy: CreateMLComponents.MetricsKey
    static trainingLoss: CreateMLComponents.MetricsKey
    static validationLoss: CreateMLComponents.MetricsKey
    static trainingMaximumError: CreateMLComponents.MetricsKey
    static validationMaximumError: CreateMLComponents.MetricsKey
    static trainingError: CreateMLComponents.MetricsKey
    static validationError: CreateMLComponents.MetricsKey
    debugDescription: Swift.String
}