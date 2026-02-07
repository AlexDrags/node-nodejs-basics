import { argv, env} from 'node:process';
const parseEnv = () => {
    // Write your code here
    const args = argv.slice(2);
    args.forEach((element, index) => {
      if (element.substring(0, 4) === 'RSS_') {
        env.element = args[index + 1];
      }
    });

    args.forEach((element, index) => {
      if (element.substring(0, 4) === 'RSS_') console.log(element + '=' + env.element);
    });
};

parseEnv();
