import * as Self from 'Self';

export interface DeleteIntent<DeleteIntent, Self.Entity> extends SystemIntent, AppIntent, Sendable, PersistentlyIdentifiable{
    entities: Self.Entity[]
}