import { ContainerBuilder, YamlFileLoader } from 'node-dependency-injection';

const container = new ContainerBuilder();
const loader = new YamlFileLoader(container);
const env = process.env.NODE_ENV || 'dev';

// node-dependency-injection >= 4 loads and compiles asynchronously
export const loadContainer = async (): Promise<void> => {
  await loader.load(`${__dirname}/application_${env}.yaml`);
  await container.compile();
};

export default container;
