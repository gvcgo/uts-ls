import * as Foundation from 'Foundation';
import * as AppIntents from 'AppIntents';

export interface TransientAppEntity<TransientAppEntity> extends AppEntity, Identifiable, DisplayRepresentable, TypeDisplayRepresentable, InstanceDisplayRepresentable, CustomLocalizedStringResourceConvertible, AppValue, Sendable, PersistentlyIdentifiable{
    constructor<TransientAppEntity>();
    id: Foundation.UUID
}

export namespace TransientAppEntity{
    export var defaultQuery: AppIntents._TransientAppEntityQuery<TransientAppEntity>
}