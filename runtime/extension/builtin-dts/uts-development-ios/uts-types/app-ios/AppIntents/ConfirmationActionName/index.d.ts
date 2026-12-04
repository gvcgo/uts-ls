import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AppIntents from 'AppIntents';

export class ConfirmationActionName{
    static add: AppIntents.ConfirmationActionName
    static addData: AppIntents.ConfirmationActionName
    static book: AppIntents.ConfirmationActionName
    static buy: AppIntents.ConfirmationActionName
    static call: AppIntents.ConfirmationActionName
    static checkIn: AppIntents.ConfirmationActionName
    static continue: AppIntents.ConfirmationActionName
    static create: AppIntents.ConfirmationActionName
    static do: AppIntents.ConfirmationActionName
    static download: AppIntents.ConfirmationActionName
    static filter: AppIntents.ConfirmationActionName
    static find: AppIntents.ConfirmationActionName
    static get: AppIntents.ConfirmationActionName
    static go: AppIntents.ConfirmationActionName
    static log: AppIntents.ConfirmationActionName
    static open: AppIntents.ConfirmationActionName
    static order: AppIntents.ConfirmationActionName
    static pay: AppIntents.ConfirmationActionName
    static play: AppIntents.ConfirmationActionName
    static playSound: AppIntents.ConfirmationActionName
    static post: AppIntents.ConfirmationActionName
    static request: AppIntents.ConfirmationActionName
    static run: AppIntents.ConfirmationActionName
    static search: AppIntents.ConfirmationActionName
    static send: AppIntents.ConfirmationActionName
    static set: AppIntents.ConfirmationActionName
    static share: AppIntents.ConfirmationActionName
    static start: AppIntents.ConfirmationActionName
    static startNavigation: AppIntents.ConfirmationActionName
    static toggle: AppIntents.ConfirmationActionName
    static turnOff: AppIntents.ConfirmationActionName
    static turnOn: AppIntents.ConfirmationActionName
    static view: AppIntents.ConfirmationActionName
    /**
     * @paramLabel acceptLabel
     * @paramLabel acceptAlternatives
     * @paramLabel denyLabel
     * @paramLabel denyAlternatives
     * @paramLabel destructive
     */
    static custom(acceptLabel: Foundation.LocalizedStringResource, acceptAlternatives: Foundation.LocalizedStringResource[], denyLabel: Foundation.LocalizedStringResource, denyAlternatives: Foundation.LocalizedStringResource[], destructive: Swift.Bool): AppIntents.ConfirmationActionName;
}