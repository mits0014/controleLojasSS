const fs = require('fs');
const path = require('path');

const dirsToReplaceTypes = ['dto', 'domain', 'repository', 'service'].map(d => path.join('app/api', d));

dirsToReplaceTypes.forEach(dir => {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.ts'));
  files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace all type references: id?: string, franchiseId: string, etc.
    content = content.replace(/\b(id|updatedById|uploadedById|authorId|franchiseId|customizationId|documentId|integrationId|mainAnalystId|backupAnalystId)(\??):\s*string/g, '$1$2: number');
    
    // Replace function parameters like (id: string) => (id: number)
    content = content.replace(/\(\s*([a-zA-Z0-9_]+Id|id)\s*:\s*string\s*\)/g, '($1: number)');
    
    fs.writeFileSync(filePath, content);
  });
});

console.log('Types replaced successfully.');

const controllerDir = path.join('app/api', 'controller');
if (fs.existsSync(controllerDir)) {
  const files = fs.readdirSync(controllerDir).filter(f => f.endsWith('.ts'));
  files.forEach(file => {
    if (file === 'AnalystController.ts') return; // already fixed
    
    const filePath = path.join(controllerDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Let's add parseInt logic if we see params.id being passed
    // We can just replace `params.id` and `params.franchiseId` with `parseInt(params.id, 10)` in the method body!
    // But safely, we can just replace the specific calls: `.getById(params.id)`
    content = content.replace(/getById\((params\.[a-zA-Z0-9_]+Id|params\.id)\)/g, 'getById(parseInt($1, 10))');
    content = content.replace(/delete\((params\.[a-zA-Z0-9_]+Id|params\.id)\)/g, 'delete(parseInt($1, 10))');
    content = content.replace(/update\((params\.[a-zA-Z0-9_]+Id|params\.id),\s*body\)/g, 'update(parseInt($1, 10), body)');
    content = content.replace(/Status\((params\.[a-zA-Z0-9_]+Id|params\.id),\s*body\.(.*?)\)/g, 'Status(parseInt($1, 10), body.$2)');
    content = content.replace(/([a-zA-Z]+)\((params\.[a-zA-Z0-9_]+Id|params\.id)\)/g, '$1(parseInt($2, 10))');
    
    // For methods getting two params like `link(params.id, body.documentId)`
    content = content.replace(/([a-zA-Z]+)\(params\.id,\s*(.*?)\)/g, '$1(parseInt(params.id, 10), $2)');
    
    fs.writeFileSync(filePath, content);
  });
}
console.log('Controllers modified successfully.');
