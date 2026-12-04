import * as AppIntents from 'AppIntents';
import * as Self from 'Self';

export interface AppEntity<AppEntity = Self.ValueType, Self.DefaultQuery, Self.ID> extends Identifiable, DisplayRepresentable, TypeDisplayRepresentable, InstanceDisplayRepresentable, CustomLocalizedStringResourceConvertible, AppValue, Sendable, PersistentlyIdentifiable{
    displayRepresentation: AppIntents.DisplayRepresentation
    id: Self.ID
}

export namespace AppEntity{
    export var defaultQuery: Self.DefaultQuery
    export var defaultResolverSpecification: AppIntents.EmptyResolverSpecification<AppEntity>
    export var defaultResolverSpecification: some
    export var defaultQuery: AppIntents._RawRepresentableStringQuery<AppEntity>
}