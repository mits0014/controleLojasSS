const fs = require('fs');

// 1. ICustomizationRepository -> IRuleRepository
let iface = fs.readFileSync('app/api/domain/ICustomizationRepository.ts', 'utf8');
iface = iface.replace(/Customization/g, 'Rule');
iface = iface.replace(/customization/g, 'rule');
iface = iface.replace(/CreateRuleDTO/g, 'CreateRuleDTO');
fs.writeFileSync('app/api/domain/IRuleRepository.ts', iface);

// 2. CustomizationRepository -> RuleRepository
let repo = fs.readFileSync('app/api/repository/CustomizationRepository.ts', 'utf8');
repo = repo.replace(/Customization/g, 'Rule');
repo = repo.replace(/customization/g, 'rule');

// Specific Prisma/Database model swaps
repo = repo.replace(/prisma\.rule/g, 'prisma.businessRule');
repo = repo.replace(/"Rule"/g, '"BusinessRule"');
repo = repo.replace(/RuleDocumentDTO/g, 'RuleDocumentDTO');

// Fix the name/description to title/content mapping just for BusinessRules
repo = repo.replace(/name:/g, 'title:');
repo = repo.replace(/description:/g, 'content:');
repo = repo.replace(/record\.name/g, 'record.title');
repo = repo.replace(/record\.description/g, 'record.content');
repo = repo.replace(/data\.name/g, 'data.title');
repo = repo.replace(/data\.description/g, 'data.content');
repo = repo.replace(/doc\.name(?!F)/g, 'doc.title');
repo = repo.replace(/doc\.description/g, 'doc.content');

// Fix unaccent matching for SQL raw queries
repo = repo.replace(/unaccent\(a\."title"\)/g, 'unaccent(a."title")');

// Fix Franchise mapping
repo = repo.replace(/ruleTitle:/g, 'ruleTitle:'); // No op? Let's check original:
// Original FranchiseCustomizationDTO mapping:
// customizationName: record.customization.name
// regex applied above -> ruleName: record.rule.title
// But FranchiseRuleDTO uses ruleTitle:
repo = repo.replace(/ruleName:/g, 'ruleTitle:');

fs.writeFileSync('app/api/repository/RuleRepository.ts', repo);
console.log('Successfully cloned and abstracted Customization logic to Rules');
