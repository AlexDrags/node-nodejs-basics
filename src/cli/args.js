import { argv } from 'node:process';

const parseArgs = () => {
  // Write your code here
  const prop = [];
  const vals = [];
  const args = argv.slice(2);
  args.forEach((element, index) => {
    if (element.substring(0, 2) !== '--') vals.push(element);
    if (element.substring(0, 2) === '--') prop.push(element.slice(2));
  });
  prop.forEach((element, index) => {
    console.log(element + ' ' + 'is' + ' ' + vals[index]);
  });
};

parseArgs();
