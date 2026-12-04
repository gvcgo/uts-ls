import * as Self from 'Self';

export interface PredictableIntent<PredictableIntent, Self.Prediction> extends AppIntent, Sendable, PersistentlyIdentifiable{
}

export namespace PredictableIntent{
    export var predictionConfiguration: Self.Prediction
}