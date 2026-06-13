import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureKeyvaultSecrets implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Keyvault Secrets',
                name: 'N8nDevAzureKeyvaultSecrets',
                icon: { light: 'file:./azure-keyvault-secrets.png', dark: 'file:./azure-keyvault-secrets.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure management API provides RESTful web services for Azure Key Vault interaction.',
                defaults: { name: 'Azure Keyvault Secrets' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureKeyvaultSecretsApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
