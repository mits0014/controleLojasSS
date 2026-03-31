const fs = require('fs');
let content = fs.readFileSync('components/application/table/tableRules.tsx', 'utf8');

// Modifying interface
content = content.replace(/name: string;/g, "title: string;\n    category: string | null;");
content = content.replace(/description: string \| null;/g, "content: string | null;");
content = content.replace(/active: boolean;\n/g, "");

// Modifying editData and createData states
content = content.replace(/{ name: string, description: string, active: boolean, documentIds: number\[\] }/g, "{ title: string, category: string, content: string, documentIds: number[] }");
content = content.replace(/{ name: '', description: '', active: false, documentIds: \[\] }/g, "{ title: '', category: '', content: '', documentIds: [] }");
content = content.replace(/{name\?: string, description\?: string, documentIds\?: number\[\]}/g, "{title?: string, category?: string, content?: string, documentIds?: number[]}");
content = content.replace(/{ name: '', description: '', documentIds: \[\] }/g, "{ title: '', category: '', content: '', documentIds: [] }");

// Modifying variable accesses
content = content.replace(/item\.name/g, "item.title");
content = content.replace(/item\.description/g, "item.content");
content = content.replace(/\.name=/g, ".title=");
content = content.replace(/name: item\.title/g, "title: item.title, category: item.category || ''");
content = content.replace(/description: item\.content \|\| ''/g, "content: item.content || ''");
content = content.replace(/,\s*active: item\.active/g, "");
content = content.replace(/a\.name/g, "a.title");

// Handling the table columns
content = content.replace(/column: "name"/g, 'column: "title"');
content = content.replace(/id="name" label="Nome"/g, 'id="title" label="Título"');
content = content.replace(/id="description" label="Descrição"/g, 'id="category" label="Categoria" />\n                            <Table.Head id="content" label="Conteúdo"');
content = content.replace(/<Table\.Head id="active" label="Status" allowsSorting \/>/g, "");

// Handle input states mapping
content = content.replace(/editData\.name/g, "editData.title");
content = content.replace(/editData\.description/g, "editData.content");
content = content.replace(/createData\.name/g, "createData.title");
content = content.replace(/createData\.description/g, "createData.content");

fs.writeFileSync('components/application/table/tableRules.tsx', content);
console.log('Done refactoring Rules table UI');
