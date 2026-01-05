import { Product } from '@/data/types/Product';
import { Client, Account, ID, Models, Databases } from 'react-native-appwrite';

const client = new Client();

client.setEndpoint('https://fra.cloud.appwrite.io/v1').setProject('692c35ce001ae0bbd4fb');

export const account = new Account(client);

const databases = new Databases(client);

export async function getProducts(): Promise<Product[]>
{ 
    const response = await databases.listDocuments(
         "695a370a00012c4487d0", 
         "695a377f0026acd8fe94" ); 
         return response.documents as Product[]; 
}
