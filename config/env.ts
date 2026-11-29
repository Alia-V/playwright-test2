import 'dotenv/config';

const environments = {
  dev: { baseUrl: 'https://the-internet.herokuapp.com' },
  stage: { baseUrl: 'https://the-internet.herokuapp.com' },
  test: { baseUrl: 'https://the-internet.herokuapp.com' },
};

type EnvName = keyof typeof environments;

const name = (process.env.TEST_ENV ?? 'dev') as EnvName;

if (!(name in environments)) {
  throw new Error(
    `Unknown TEST_ENV "${name}". Use one of: ${Object.keys(environments).join(', ')}`,
  );
}

export const env = {
  name,
  baseUrl: process.env.BASE_URL ?? environments[name].baseUrl,
  user: {
    name: process.env.USER_NAME ?? '',
    password: process.env.USER_PASSWORD ?? '',
  },
};
