import * as AppIntents from 'AppIntents';
import * as Self from 'Self';

export interface IntentResult<Self.OpensAppIntent, Self.Value>{
    value: Self.Value
    /**
     * @paramLabel value
     */
    /**
     * @paramLabel opensIntent
     */
    /**
     * @paramLabel dialog
     */
    /**
     * @paramLabel value
     * @paramLabel opensIntent
     */
    /**
     * @paramLabel value
     * @paramLabel dialog
     */
    /**
     * @paramLabel value
     * @paramLabel opensIntent
     * @paramLabel dialog
     */
    /**
     * @paramLabel actionButtonIntent
     */
    /**
     * @paramLabel actionButtonIntent
     * @paramLabel dialog
     */
    /**
     * @paramLabel value
     * @paramLabel actionButtonIntent
     */
    /**
     * @paramLabel value
     * @paramLabel actionButtonIntent
     * @paramLabel dialog
     */
}

export namespace IntentResult{
    export function result<IntentResult = AppIntents.IntentResultContainer<Swift.Never>(): IntentResult;
    export function result<IntentResult = AppIntents.IntentResultContainer<Value, Value>(value: Value): IntentResult;
    export function result<IntentResult = AppIntents.IntentResultContainer<Swift.Never, OpensAppIntent>(opensIntent: OpensAppIntent): IntentResult;
    export function result<IntentResult = AppIntents.IntentResultContainer<Swift.Never>(dialog: AppIntents.IntentDialog): IntentResult;
    export function result<IntentResult = AppIntents.IntentResultContainer<Value, Value, OpensAppIntent>(value: Value, opensIntent: OpensAppIntent): IntentResult;
    export function result<IntentResult = AppIntents.IntentResultContainer<Value, Value>(value: Value, dialog: AppIntents.IntentDialog): IntentResult;
    export function result<IntentResult = AppIntents.IntentResultContainer<Value, Value, OpensAppIntent>(value: Value, opensIntent: OpensAppIntent, dialog: AppIntents.IntentDialog): IntentResult;
    export function result<IntentResult = AppIntents.IntentResultContainer<Swift.Never, Intent>(actionButtonIntent: Intent): IntentResult;
    export function result<IntentResult = AppIntents.IntentResultContainer<Swift.Never, Intent>(actionButtonIntent: Intent, dialog: AppIntents.IntentDialog): IntentResult;
    export function result<IntentResult = AppIntents.IntentResultContainer<Value, Value, Intent>(value: Value, actionButtonIntent: Intent): IntentResult;
    export function result<IntentResult = AppIntents.IntentResultContainer<Value, Value, Intent>(value: Value, actionButtonIntent: Intent, dialog: AppIntents.IntentDialog): IntentResult;
}