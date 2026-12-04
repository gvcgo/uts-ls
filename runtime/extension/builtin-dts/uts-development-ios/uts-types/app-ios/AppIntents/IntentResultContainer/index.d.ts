import * as AppIntents from 'AppIntents';

export class IntentResultContainer<Value, OpensAppIntent, Snippet, Dialog>{
    value: Value
    dialog: AppIntents.IntentDialog
    opensIntent: OpensAppIntent
}