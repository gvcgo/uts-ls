export * from "./ValidationData"

import * as Swift from 'Swift';
import * as NaturalLanguage from 'NaturalLanguage';
import * as CreateML from 'CreateML';

export namespace MLTextClassifier{
    /**
     * Parameters that specify model training parameters and validation data.
     */
    export class ModelParameters{
        algorithm: CreateML.MLTextClassifier.ModelAlgorithmType
        language: NaturalLanguage.NLLanguage
        validationData: CreateML.MLDataTable
        validation: CreateML.MLTextClassifier.ModelParameters.ValidationData
        textColumnValidationData: Swift.String
        labelColumnValidationData: Swift.String
        maxIterations: Swift.Int
        /**
         * @paramLabel validation
         * @paramLabel algorithm
         * @paramLabel language
         */
        constructor(validation: CreateML.MLTextClassifier.ModelParameters.ValidationData, algorithm: CreateML.MLTextClassifier.ModelAlgorithmType, language: NaturalLanguage.NLLanguage);
        /**
         * @paramLabel validationData
         * @paramLabel algorithm
         * @paramLabel language
         * @paramLabel textColumnValidationData
         * @paramLabel labelColumnValidationData
         */
        constructor(validationData: CreateML.MLDataTable, algorithm: CreateML.MLTextClassifier.ModelAlgorithmType, language: NaturalLanguage.NLLanguage, textColumnValidationData: Swift.String, labelColumnValidationData: Swift.String);
        /**
         * @paramLabel validationData
         * @paramLabel algorithm
         * @paramLabel language
         */
        constructor(validationData: , algorithm: CreateML.MLTextClassifier.ModelAlgorithmType, language: NaturalLanguage.NLLanguage);
        /**
         * @paramLabel validationData
         * @paramLabel algorithm
         * @paramLabel language
         */
        constructor(validationData: CreateML.MLTextClassifier.DataSource, algorithm: CreateML.MLTextClassifier.ModelAlgorithmType, language: NaturalLanguage.NLLanguage);
        description: Swift.String
        debugDescription: Swift.String
        playgroundDescription: any
    }
}