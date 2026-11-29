import { defineEnvVars } from '@sveltejs/kit/env';

/** 未設定を許容する文字列バリデータ（ローカル開発では外部APIなしで動かせるようにする） */
const optionalString = (value: string | undefined) => value;

export const variables = defineEnvVars({
	MICROCMS_SERVICE_DOMAIN: {
		description: 'MicroCMS のサービスドメイン（例: your-service）',
		schema: optionalString
	},
	MICROCMS_API_KEY: {
		description: 'MicroCMS の API キー（サーバー側でのみ利用）',
		schema: optionalString
	}
});
