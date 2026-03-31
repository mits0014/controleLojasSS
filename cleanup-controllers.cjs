const fs = require('fs');
const path = require('path');

const controllerDir = path.join('app/api', 'controller');
if (fs.existsSync(controllerDir)) {
  const files = fs.readdirSync(controllerDir).filter(f => f.endsWith('.ts'));
  files.forEach(file => {
    const filePath = path.join(controllerDir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // 1. Fix double parseInt
    content = content.replace(/parseInt\(parseInt\((.*?),\s*10\),\s*10\)/g, 'parseInt($1, 10)');

    // 2. Fix authorId header extraction (no fallback 'system-user')
    // e.g. const authorId = request.headers.get('x-user-id') || 'system-user';
    content = content.replace(/const authorId = request\.headers\.get\('x-user-id'\) \|\| 'system-user';/g, 
        "const authorId = parseInt(request.headers.get('x-user-id') || '1', 10);");
    
    // e.g. const authorId = request.headers.get('x-user-id');
    //      if (!authorId) { return NextResponse.json({ error: 'User not authenticated' }, { status: 401 }); }
    content = content.replace(/const authorId = request\.headers\.get\('x-user-id'\);\s*if \(\!authorId\) \{/g, 
        "const authorIdStr = request.headers.get('x-user-id');\n      const authorId = parseInt(authorIdStr || '', 10);\n      if (isNaN(authorId)) {");

    // 3. Fix paramId string assignment
    // e.g. const paramId = params.id;
    content = content.replace(/const paramId = params\.id;/g, "const paramId = parseInt(params.id, 10);");

    // 4. Any direct getRuleByName/etc that receives name (string) string->number bugs from my previous replace
    // I replaced `(id: string)` with `(id: number)`, but didn't touch `name: string`.

    // Fix createFranchiseRule('', body, authorId)
    content = content.replace(/createFranchiseRule\('',/g, "createFranchiseRule(0,");

    fs.writeFileSync(filePath, content);
  });
}

// Check other files that might have string->number bugs
const routeFiles = fs.readdirSync(path.join('app/api', 'routes'), {recursive: true}).filter(f => typeof f === 'string' && f.endsWith('.ts'));
routeFiles.forEach(file => {
  const filePath = path.join('app/api', 'routes', file);
  let content = fs.readFileSync(filePath, 'utf8');
  // if some routes pass paramId without converting... wait, routes pass {params} directly to controller.
});

console.log('Controllers cleanup complete.');
