import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const appDir = path.join(__dirname, '../app/api/routes');
const outputFile = path.join(__dirname, '../postman_collection.json');

async function scanNextJsRoutes(dir) {
  let routes = [];
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      routes = routes.concat(await scanNextJsRoutes(fullPath));
    } else if (file === 'route.ts' || file === 'route.js') {
      const content = fs.readFileSync(fullPath, 'utf-8');
      const relativePath = path.relative(appDir, path.dirname(fullPath));
      let apiPath = '/' + relativePath.replace(/\\/g, '/');
      if (apiPath === '/.') apiPath = '/';

      const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

      for (const method of methods) {
        if (
          content.includes(`export async function ${method}`) ||
          content.includes(`export function ${method}`) ||
          content.includes(`export const ${method}`)
        ) {
          routes.push({
            method,
            path: convertNextPathToPostman(apiPath),
            originalPath: apiPath,
          });
        }
      }
    }
  }

  return routes;
}

function convertNextPathToPostman(nextPath) {
  return nextPath.replace(/\[(\w+)\]/g, ':$1'); // [id] -> :id
}

function generateRouteName(method, pathname) {
  // basic naming: "GET franchises/:id" -> "GET franchises id" -> capitalize
  let name = pathname.replace(/[/:]/g, ' ').trim();
  if (name === '') name = 'root';
  return `${method} ${name}`;
}

function generatePostmanCollection(routes) {
  const collection = {
    info: {
      name: "Franchise Knowledge Base API (Auto-generated)",
      description: "Auto-generated collection based on Next.js routes",
      schema: "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
    },
    variable: [
      { key: "baseUrl", value: "http://localhost:3000/api/routes", type: "string" },
      { key: "authToken", value: "", type: "string" }
    ],
    auth: {
      type: "bearer",
      bearer: [
        { key: "token", value: "{{authToken}}", type: "string" }
      ]
    },
    item: []
  };

  const groups = {};

  routes.forEach(route => {
    // Determine the resource folder (e.g., /franchises, /auth, /analysts)
    const parts = route.path.split('/').filter(Boolean);
    let resource = parts[0] || 'root';
    
    // Capitalize resource
    resource = resource.charAt(0).toUpperCase() + resource.slice(1);

    if (!groups[resource]) {
      groups[resource] = [];
    }

    groups[resource].push(route);
  });

  for (const [resource, resourceRoutes] of Object.entries(groups)) {
    const folder = {
      name: resource,
      item: resourceRoutes.map(route => createPostmanRequest(route))
    };
    collection.item.push(folder);
  }

  return collection;
}

function createPostmanRequest(route) {
  const pathSegments = route.path.split('/').filter(Boolean);

  const variables = [];
  const paramRegex = /:(\w+)/g;
  let match;
  while ((match = paramRegex.exec(route.path)) !== null) {
    variables.push({
      key: match[1],
      value: `{{${match[1]}}}`, 
    });
  }

  const item = {
    name: generateRouteName(route.method, route.path),
    request: {
      method: route.method,
      header: [
        { key: "Content-Type", value: "application/json", type: "text" }
      ],
      url: {
        raw: `{{baseUrl}}${route.path === '/' ? '' : route.path}`,
        host: ["{{baseUrl}}"],
        path: pathSegments,
        variable: variables.length > 0 ? variables : undefined
      }
    }
  };

  if (route.path.includes('/auth/login') && route.method === 'POST') {
    item.event = [
      {
        listen: "test",
        script: {
          exec: [
            "var jsonData = pm.response.json();",
            "if (jsonData.token) {",
            "    pm.environment.set(\"authToken\", jsonData.token);",
            "    pm.collectionVariables.set(\"authToken\", jsonData.token);",
            "}"
          ],
          type: "text/javascript"
        }
      }
    ];
    // Override auth for login
    item.request.auth = { type: "noauth" };
  }

  if (['POST', 'PUT', 'PATCH'].includes(route.method)) {
     item.request.body = {
        mode: "raw",
        raw: "{\n  \n}",
        options: { raw: { language: "json" } }
     };
  }

  return item;
}

async function main() {
  console.log('Scanning Next.js routes in app/api...');
  const routes = await scanNextJsRoutes(appDir);
  console.log(`Found ${routes.length} endpoints.`);

  const collection = generatePostmanCollection(routes);
  
  fs.writeFileSync(outputFile, JSON.stringify(collection, null, 2));
  console.log(`Postman collection written to ${outputFile}`);
}

main().catch(console.error);
