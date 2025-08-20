import AWS from 'aws-sdk';
import dotenv from 'dotenv';

dotenv.config();

AWS.config.update({
    region: process.env.AWS_REGION,
});

const comprehend = new AWS.Comprehend();

export async function analyzeTextNLP(text: string) {
    const sentimentParams = {
        LanguageCode: 'en',
        Text: text
    };

    const keyPhrasesParams = {
        LanguageCode: 'en',
        Text: text
    };

    const entitiesParams = {
        LanguageCode: 'en',
        Text: text
    };

    const sentiment = await comprehend.detectSentiment(sentimentParams).promise();
    const keyPhrases = await comprehend.detectKeyPhrases(keyPhrasesParams).promise();
    const entities = await comprehend.detectEntities(entitiesParams).promise();

    return {
        sentiment: sentiment.Sentiment,
        keyPhrases: keyPhrases.KeyPhrases?.map(p => p.Text),
        entities: entities.Entities?.map(e => e.Text)
    };
}
