/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-preset-angular',
  testEnvironment: 'jest-environment-jsdom',

  roots: ['<rootDir>/src'],
  testMatch: ['**/*.spec.ts'],

  transform: {
    '^.+\\.(ts|js|mjs)$': 'jest-preset-angular',  
  },

  moduleFileExtensions: ['ts', 'js', 'mjs', 'html', 'json'],

  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
  globalSetup: 'jest-preset-angular/global-setup',

  moduleNameMapper: {
    '^@angular/common/http$': '<rootDir>/src/testing/http-client.stub.ts',
    '^sweetalert2$': '<rootDir>/src/testing/sweetalert2.stub.ts',


    '\\.html$': '<rootDir>/src/testing/htmlMock.js',
    '\\.(scss|sass|css)$': 'identity-obj-proxy',
  },

  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
};
