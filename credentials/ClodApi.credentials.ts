import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class ClodApi implements ICredentialType {
	name = 'clodApi';
	displayName = 'CLōD API';
	icon = { light: 'file:clod-logo.svg', dark: 'file:clod-logo.svg' } as const;
	documentationUrl = 'https://app.clod.io/user/documentation';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
			required: true,
			description: 'Your CLōD API key',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.clod.io/v1',
			url: '/models',
			method: 'GET',
		},
	};
}
