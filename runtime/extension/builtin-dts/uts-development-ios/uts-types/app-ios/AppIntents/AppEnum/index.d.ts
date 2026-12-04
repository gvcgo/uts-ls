export interface AppEnum<AppEnum, Self.RawValue> extends RawRepresentable, StaticDisplayRepresentable, TypeDisplayRepresentable, CaseDisplayRepresentable, Hashable, Equatable, CaseIterable, CustomLocalizedStringResourceConvertible, AppValue, Sendable, PersistentlyIdentifiable{
}

export namespace AppEnum{
    export var defaultResolverSpecification: some
}