const fs = require('fs');

const mappings = [
  {
    src: 'app/api/domain/ICustomizationService.ts',
    dest: 'app/api/domain/IRuleService.ts'
  },
  {
    src: 'app/api/service/CustomizationService.ts',
    dest: 'app/api/service/RuleService.ts'
  },
  {
    src: 'app/api/controller/CustomizationController.ts',
    dest: 'app/api/controller/RuleController.ts'
  }
];

mappings.forEach(m => {
  let content = fs.readFileSync(m.src, 'utf8');
  content = content.replace(/Customization/g, 'Rule');
  content = content.replace(/customization/g, 'rule');
  fs.writeFileSync(m.dest, content);
});

let routeContent = fs.readFileSync('app/api/routes/franchises/[id]/rules/route.ts', 'utf8');
routeContent = routeContent.replace(/createFranchiseRule/g, 'activateFranchiseRule');
fs.writeFileSync('app/api/routes/franchises/[id]/rules/route.ts', routeContent);

console.log('Successfully cloned API layers');
