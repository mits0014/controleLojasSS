import { FranchiseRepository } from '../repository/FranchiseRepository';
import { AnalystRepository } from '../repository/AnalystRepository';
import { AnalystService } from '../service/AnalystService';
import { AnalystController } from '../controller/AnalystController';
import { FranchiseService } from '../service/FranchiseService';
import { FranchiseController } from '../controller/FranchiseController';

import { ResponsibilityRepository } from '../repository/ResponsibilityRepository';
import { ResponsibilityService } from '../service/ResponsibilityService';
import { ResponsibilityController } from '../controller/ResponsibilityController';

import { RuleRepository } from '../repository/RuleRepository';
import { RuleService } from '../service/RuleService';
import { RuleController } from '../controller/RuleController';

import { DocumentRepository } from '../repository/DocumentRepository';
import { DocumentService } from '../service/DocumentService';
import { DocumentController } from '../controller/DocumentController';

// Composition Root (Manual DI Container)
const franchiseRepository = new FranchiseRepository();
const franchiseService = new FranchiseService(franchiseRepository);
export const franchiseController = new FranchiseController(franchiseService);

const analystRepository = new AnalystRepository();
const analystService = new AnalystService(analystRepository);
export const analystController = new AnalystController(analystService);

const responsibilityRepository = new ResponsibilityRepository();
const responsibilityService = new ResponsibilityService(responsibilityRepository);
export const responsibilityController = new ResponsibilityController(responsibilityService);

const ruleRepository = new RuleRepository();
const ruleService = new RuleService(ruleRepository);
export const ruleController = new RuleController(ruleService);

const documentRepository = new DocumentRepository();
const documentService = new DocumentService(documentRepository);
export const documentController = new DocumentController(documentService);

import { CustomizationRepository } from '../repository/CustomizationRepository';
import { CustomizationService } from '../service/CustomizationService';
import { CustomizationController } from '../controller/CustomizationController';

import { IntegrationRepository } from '../repository/IntegrationRepository';
import { IntegrationService } from '../service/IntegrationService';
import { IntegrationController } from '../controller/IntegrationController';

const customizationRepository = new CustomizationRepository();
const customizationService = new CustomizationService(customizationRepository);
export const customizationController = new CustomizationController(customizationService);

const integrationRepository = new IntegrationRepository();
const integrationService = new IntegrationService(integrationRepository);
export const integrationController = new IntegrationController(integrationService);

import { NoteRepository } from '../repository/NoteRepository';
import { NoteService } from '../service/NoteService';
import { NoteController } from '../controller/NoteController';

const noteRepository = new NoteRepository();
const noteService = new NoteService(noteRepository);
export const noteController = new NoteController(noteService);

import { ContactRepository } from '../repository/ContactRepository';
import { ContactService } from '../service/ContactService';
import { ContactController } from '../controller/ContactController';

const contactRepository = new ContactRepository();
const contactService = new ContactService(contactRepository);
export const contactController = new ContactController(contactService);

import { AuthService } from '../service/AuthService';
export const authService = new AuthService(analystRepository);
