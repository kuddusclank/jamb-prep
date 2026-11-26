import {
  pgTable, uuid, text, timestamp, boolean, numeric, integer,
  pgEnum, jsonb, index, uniqueIndex, date, primaryKey
} from 'drizzle-orm/pg-core';

// ==========================================
// Enums
// ==========================================
export const userRoleEnum = pgEnum('user_role', ['student', 'admin', 'reviewer', 'school_admin']);
export const questionStatusEnum = pgEnum('question_status', ['draft', 'reviewed', 'published', 'archived']);
export const reportStatusEnum = pgEnum('report_status', ['open', 'investigating', 'resolved', 'dismissed']);
export const difficultyEnum = pgEnum('difficulty_level', ['easy', 'medium', 'hard']);
export const attemptModeEnum = pgEnum('attempt_mode', ['practice', 'mock']);
export const attemptStatusEnum = pgEnum('attempt_status', ['in_progress', 'completed', 'abandoned', 'expired']);
export const paymentStatusEnum = pgEnum('payment_status', ['pending', 'success', 'failed']);
export const referralStatusEnum = pgEnum('referral_status', ['pending', 'qualified']);
export const rewardStatusEnum = pgEnum('reward_status', ['available', 'redeemed', 'expired']);
export const blogPostStatusEnum = pgEnum('blog_post_status', ['draft', 'published', 'archived']);
export const blogCategoryEnum = pgEnum('blog_category', ['news', 'solution', 'tips', 'guide']);

// ==========================================
// 1. User Profiles & Academic Preferences
// ==========================================
export const profiles = pgTable('profiles', {
  id: uuid('id').primaryKey(), // References Supabase auth.users.id
  displayName: text('display_name').notNull(),
  email: text('email').notNull().unique(),
  role: userRoleEnum('role').default('student').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}).enableRLS();

export const studentPreferences = pgTable('student_preferences', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull().unique(),
  targetScore: integer('target_score').default(250).notNull(),
  examYear: integer('exam_year').default(2026).notNull(),
  targetInstitution: text('target_institution'),
  targetCourse: text('target_course'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}).enableRLS();

// ==========================================
// 2. Academic Curriculum Hierarchy
// ==========================================
export const subjects = pgTable('subjects', {
  id: uuid('id').defaultRandom().primaryKey(),
  code: text('code').notNull().unique(), // e.g. 'ENG', 'MTH', 'PHY', 'CHM', 'BIO', 'ECN', 'GOV', 'LIT'
  name: text('name').notNull(),
  isCompulsory: boolean('is_compulsory').default(false).notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  displayOrder: integer('display_order').default(0).notNull(),
}).enableRLS();

export const studentSubjects = pgTable('student_subjects', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  subjectId: uuid('subject_id').references(() => subjects.id, { onDelete: 'cascade' }).notNull(),
}, (table) => [
  uniqueIndex('user_subject_unique_idx').on(table.userId, table.subjectId)
]).enableRLS();

export const topics = pgTable('topics', {
  id: uuid('id').defaultRandom().primaryKey(),
  subjectId: uuid('subject_id').references(() => subjects.id, { onDelete: 'cascade' }).notNull(),
  title: text('title').notNull(),
  slug: text('slug').notNull(),
  displayOrder: integer('display_order').default(0).notNull(),
}, (table) => [
  index('topic_subject_idx').on(table.subjectId)
]).enableRLS();

export const passages = pgTable('passages', {
  id: uuid('id').defaultRandom().primaryKey(),
  subjectId: uuid('subject_id').references(() => subjects.id, { onDelete: 'cascade' }).notNull(),
  title: text('title'),
  content: text('content').notNull(),
  source: text('source'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}).enableRLS();

// ==========================================
// 3. Question Bank & Solutions
// ==========================================
export const questions = pgTable('questions', {
  assessmentEnabled: boolean('assessment_enabled').default(true).notNull(),
  id: uuid('id').defaultRandom().primaryKey(),
  subjectId: uuid('subject_id').references(() => subjects.id, { onDelete: 'cascade' }).notNull(),
  topicId: uuid('topic_id').references(() => topics.id, { onDelete: 'cascade' }).notNull(),
  passageId: uuid('passage_id').references(() => passages.id, { onDelete: 'set null' }),
  stem: text('stem').notNull(), // Question text with LaTeX
  imageUrl: text('image_url'),
  difficulty: difficultyEnum('difficulty').default('medium').notNull(),
  examYear: integer('exam_year'),
  status: questionStatusEnum('status').default('draft').notNull(),
  editorialRevision: integer('editorial_revision').default(1).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index('question_subject_topic_idx').on(table.subjectId, table.topicId),
  index('question_status_idx').on(table.status)
]).enableRLS();

export const questionOptions = pgTable('question_options', {
  id: uuid('id').defaultRandom().primaryKey(),
  questionId: uuid('question_id').references(() => questions.id, { onDelete: 'cascade' }).notNull(),
  label: text('label').notNull(), // 'A', 'B', 'C', 'D'
  content: text('content').notNull(), // Option text with LaTeX
  isCorrect: boolean('is_correct').notNull(), // Privileged field!
}, (table) => [
  index('option_question_idx').on(table.questionId)
]).enableRLS();

export const questionExplanations = pgTable('question_explanations', {
  id: uuid('id').defaultRandom().primaryKey(),
  questionId: uuid('question_id').references(() => questions.id, { onDelete: 'cascade' }).notNull().unique(),
  explanation: text('explanation').notNull(), // Markdown + LaTeX
  verifiedBy: uuid('verified_by').references(() => profiles.id),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}).enableRLS();

export const questionReports = pgTable('question_reports', {
  id: uuid('id').defaultRandom().primaryKey(),
  questionId: uuid('question_id').references(() => questions.id, { onDelete: 'cascade' }).notNull(),
  reporterUserId: uuid('reporter_user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  attemptId: uuid('attempt_id').references(() => attempts.id, { onDelete: 'set null' }),
  reason: text('reason').notNull(),
  comment: text('comment'),
  status: reportStatusEnum('status').default('open').notNull(),
  adminNotes: text('admin_notes'),
  resolvedBy: uuid('resolved_by').references(() => profiles.id, { onDelete: 'set null' }),
  resolvedAt: timestamp('resolved_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index('report_question_idx').on(table.questionId),
  index('report_status_idx').on(table.status),
  index('report_reporter_idx').on(table.reporterUserId),
]).enableRLS();

// ==========================================
// 4. CBT Exam Simulation & Practice Engine
// ==========================================
export const attempts = pgTable('attempts', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  examConditions: boolean('exam_conditions').default(false).notNull(),
  practiceSubjectId: uuid('practice_subject_id').references(()=>subjects.id),
  practiceTopicId: uuid('practice_topic_id').references(()=>topics.id),
  practiceRequestedCount: integer('practice_requested_count'),
  mode: attemptModeEnum('mode').notNull(), // 'practice' or 'mock'
  status: attemptStatusEnum('status').default('in_progress').notNull(),
  startedAt: timestamp('started_at', { withTimezone: true }).defaultNow().notNull(),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  blueprintManifest: jsonb('blueprint_manifest'),
  schoolMockId: uuid('school_mock_id'),
  completedAt: timestamp('completed_at', { withTimezone: true }),
}, (table) => [
  index('attempt_user_idx').on(table.userId),
  index('attempt_status_idx').on(table.status),
  index('attempts_school_mock_idx').on(table.schoolMockId),
]).enableRLS();

export const attemptQuestions = pgTable('attempt_questions', {
  id: uuid('id').defaultRandom().primaryKey(),
  attemptId: uuid('attempt_id').references(() => attempts.id, { onDelete: 'cascade' }).notNull(),
  questionId: uuid('question_id').references(() => questions.id, { onDelete: 'restrict' }).notNull(),
  subjectId: uuid('subject_id').references(() => subjects.id, { onDelete: 'cascade' }).notNull(),
  position: integer('position').notNull(), // 1 to 180
  isFlagged: boolean('is_flagged').default(false).notNull(),
  snapshot: jsonb('snapshot'),
  topicId: uuid('topic_id').references(() => topics.id),
  correctOptionId: uuid('correct_option_id'),
  frozenExplanation: text('frozen_explanation'),
}, (table) => [
  uniqueIndex('attempt_position_unique_idx').on(table.attemptId, table.position),
  index('attempt_questions_attempt_idx').on(table.attemptId)
]).enableRLS();

export const attemptAnswers = pgTable('attempt_answers', {
  id: uuid('id').defaultRandom().primaryKey(),
  attemptId: uuid('attempt_id').references(() => attempts.id, { onDelete: 'cascade' }).notNull(),
  questionId: uuid('question_id').references(() => questions.id, { onDelete: 'cascade' }).notNull(),
  selectedOptionId: uuid('selected_option_id').references(() => questionOptions.id, { onDelete: 'set null' }),
  revision: integer('revision').default(0).notNull(),
  answeredAt: timestamp('answered_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex('attempt_question_answer_unique_idx').on(table.attemptId, table.questionId)
]).enableRLS();

export const attemptResults = pgTable('attempt_results', {
  id: uuid('id').defaultRandom().primaryKey(),
  attemptId: uuid('attempt_id').references(() => attempts.id, { onDelete: 'cascade' }).notNull().unique(),
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  totalScore: integer('total_score').notNull(), // Out of 400
  englishScore: integer('english_score').notNull(), // Scaled to 100
  subject2Score: integer('subject2_score').notNull(),
  subject3Score: integer('subject3_score').notNull(),
  subject4Score: integer('subject4_score').notNull(),
  totalAnswered: integer('total_answered').notNull(),
  totalCorrect: integer('total_correct').notNull(),
  timeSpentSeconds: integer('time_spent_seconds').notNull(),
  topicBreakdown: jsonb('topic_breakdown').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index('attempt_results_user_created_idx').on(table.userId, table.createdAt),
]).enableRLS();

export const studentAppRatings = pgTable('student_app_ratings', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  attemptId: uuid('attempt_id').references(() => attempts.id, { onDelete: 'cascade' }).notNull().unique(),
  rating: integer('rating').notNull(),
  comment: text('comment'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index('student_app_ratings_created_idx').on(table.createdAt),
]).enableRLS();

// ==========================================
// 5. Payments, Subscriptions & Entitlements
// ==========================================
export const subscriptionEntitlements = pgTable('subscription_entitlements', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull().unique(),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  planCode: text('plan_code').default('MONTHLY_1000').notNull(),
  autoRenew: boolean('auto_renew').default(true).notNull(),
  cancelledAt: timestamp('cancelled_at', { withTimezone: true }),
  paystackSubscriptionCode: text('paystack_subscription_code'),
  paystackEmailToken: text('paystack_email_token'),
  paystackAuthorizationCode: text('paystack_authorization_code'),
  paystackCustomerCode: text('paystack_customer_code'),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}).enableRLS();

export const paymentTransactions = pgTable('payment_transactions', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  reference: text('reference').notNull().unique(),
  amountKobo: integer('amount_kobo').notNull(), // 100000 = ₦1,000; 50000 = ₦500
  status: paymentStatusEnum('status').default('pending').notNull(),
  channel: text('channel'),
  paystackPayload: jsonb('paystack_payload'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}).enableRLS();

export const paymentWebhookEvents = pgTable('payment_webhook_events', {
  id: uuid('id').defaultRandom().primaryKey(),
  eventId: text('event_id').notNull().unique(),
  eventType: text('event_type').notNull(),
  payload: jsonb('payload').notNull(),
  processedAt: timestamp('processed_at', { withTimezone: true }).defaultNow().notNull(),
}).enableRLS();

// ==========================================
// 6. Refer-and-Earn Viral Acquisition Engine
// ==========================================
export const referralCodes = pgTable('referral_codes', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull().unique(),
  code: text('code').notNull().unique(), // e.g. 'TOBI99'
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}).enableRLS();

export const referrals = pgTable('referrals', {
  id: uuid('id').defaultRandom().primaryKey(),
  referrerId: uuid('referrer_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  referredUserId: uuid('referred_user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull().unique(),
  status: referralStatusEnum('status').default('pending').notNull(),
  qualifiedAt: timestamp('qualified_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index('referral_referrer_idx').on(table.referrerId)
]).enableRLS();

export const referralRewards = pgTable('referral_rewards', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  rewardType: text('reward_type').default('FIRST_MONTH_50_PERCENT').notNull(),
  status: rewardStatusEnum('status').default('available').notNull(),
  redeemedAt: timestamp('redeemed_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index('reward_user_status_idx').on(table.userId, table.status)
]).enableRLS();

export const subscriptionDiscounts = pgTable('subscription_discounts', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  rewardId: uuid('reward_id').references(() => referralRewards.id).notNull(),
  transactionId: uuid('transaction_id').references(() => paymentTransactions.id).notNull(),
  originalAmountKobo: integer('original_amount_kobo').notNull(), // 100000 = ₦1,000
  discountedAmountKobo: integer('discounted_amount_kobo').notNull(), // 50000 = ₦500
  appliedAt: timestamp('applied_at', { withTimezone: true }).defaultNow().notNull(),
}).enableRLS();

// ==========================================
// 7. Diagnostic Study Coach & Topic Mastery
// ==========================================
export const studentTopicMastery = pgTable('student_topic_mastery', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  subjectId: uuid('subject_id').references(() => subjects.id, { onDelete: 'cascade' }).notNull(),
  topicId: uuid('topic_id').references(() => topics.id, { onDelete: 'cascade' }).notNull(),
  totalAttempted: integer('total_attempted').default(0).notNull(),
  totalCorrect: integer('total_correct').default(0).notNull(),
  accuracyPercent: integer('accuracy_percent').default(0).notNull(),
  lastPracticedAt: timestamp('last_practiced_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex('user_topic_mastery_unique_idx').on(table.userId, table.topicId),
  index('user_mastery_accuracy_idx').on(table.userId, table.accuracyPercent),
  index('user_subject_mastery_idx').on(table.userId, table.subjectId)
]).enableRLS();


export const attemptInterruptions = pgTable('attempt_interruptions', {
  id: uuid('id').primaryKey(),
  attemptId: uuid('attempt_id').references(() => attempts.id, { onDelete: 'cascade' }).notNull(),
  startedAt: timestamp('started_at', { withTimezone: true }).notNull(),
  endedAt: timestamp('ended_at', { withTimezone: true }),
}, (table) => [index('interruption_attempt_idx').on(table.attemptId)]).enableRLS();

export const apiIdempotencyKeys = pgTable('api_idempotency_keys', {
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  operation: text('operation').notNull(), idempotencyKey: text('idempotency_key').notNull(), requestHash: text('request_hash').notNull(),
  status: text('status').notNull(), responseStatus: integer('response_status'), responseBody: jsonb('response_body'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(), expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
}, (table) => [primaryKey({columns:[table.userId,table.operation,table.idempotencyKey]}), index('api_idempotency_expiry_idx').on(table.expiresAt)]).enableRLS();
export const dailyPracticeAllowances = pgTable('daily_practice_allowances', {
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  practiceDateWat: date('practice_date_wat').notNull(), questionsAllocated: integer('questions_allocated').notNull(),
}, (table) => [primaryKey({columns:[table.userId,table.practiceDateWat]})]).enableRLS();

export const paymentCheckoutRequests = pgTable('payment_checkout_requests', {
  userId: uuid('user_id').references(() => profiles.id, {onDelete:'cascade'}).notNull(),
  idempotencyKey: text('idempotency_key').notNull(), requestHash:text('request_hash').notNull(),
  reference:text('reference').references(()=>paymentTransactions.reference).unique().notNull(),
  status:text('status').notNull(),authorizationUrl:text('authorization_url'),
  createdAt:timestamp('created_at',{withTimezone:true}).defaultNow().notNull(),
},table=>[primaryKey({columns:[table.userId,table.idempotencyKey]})]).enableRLS();

export const paymentRenewalRequests=pgTable('payment_renewal_requests',{
 reference:text('reference').references(()=>paymentTransactions.reference).primaryKey(),userId:uuid('user_id').references(()=>profiles.id,{onDelete:'cascade'}).notNull(),
 status:text('status').notNull(),planCode:text('plan_code').notNull(),customerCode:text('customer_code').notNull(),authorizationCode:text('authorization_code').notNull(),subscriptionCode:text('subscription_code'),createdAt:timestamp('created_at',{withTimezone:true}).defaultNow().notNull(),
},table=>[index('payment_renewal_user_idx').on(table.userId,table.status)]).enableRLS();

export const adminImportJobs = pgTable('admin_import_jobs', {
  id: uuid('id').defaultRandom().primaryKey(), actorId: uuid('actor_id').references(()=>profiles.id).notNull(),
  fileHash: text('file_hash').notNull(), totalRows: integer('total_rows').notNull(), completedRows: integer('completed_rows').default(0).notNull(), completedBatches: integer('completed_batches').default(0).notNull(), status:text('status').default('in_progress').notNull(), createdAt:timestamp('created_at',{withTimezone:true}).defaultNow().notNull(), updatedAt:timestamp('updated_at',{withTimezone:true}).defaultNow().notNull(),
}, table=>[uniqueIndex('admin_import_jobs_actor_id_file_hash_key').on(table.actorId,table.fileHash)]).enableRLS();
export const adminImportBatches=pgTable('admin_import_batches',{
 jobId:uuid('job_id').references(()=>adminImportJobs.id,{onDelete:'cascade'}).notNull(),batchIndex:integer('batch_index').notNull(),requestHash:text('request_hash').notNull(),importedCount:integer('imported_count').notNull(),skippedCount:integer('skipped_count').default(0).notNull(),createdAt:timestamp('created_at',{withTimezone:true}).defaultNow().notNull(),
},table=>[primaryKey({columns:[table.jobId,table.batchIndex]})]).enableRLS();
export const questionEditorialMetadata=pgTable('question_editorial_metadata',{
 questionId:uuid('question_id').primaryKey().references(()=>questions.id,{onDelete:'cascade'}),sourceType:text('source_type').default('original').notNull(),sourceReference:text('source_reference').default('').notNull(),rightsNote:text('rights_note').default('').notNull(),imageAlt:text('image_alt').default('').notNull(),tags:jsonb('tags').default([]).notNull(),
}).enableRLS();
export const questionEditorialHistory=pgTable('question_editorial_history',{
 id:uuid('id').defaultRandom().primaryKey(),questionId:uuid('question_id').references(()=>questions.id).notNull(),revision:integer('revision').notNull(),actorId:uuid('actor_id').references(()=>profiles.id),action:text('action').notNull(),snapshot:jsonb('snapshot').notNull(),createdAt:timestamp('created_at',{withTimezone:true}).defaultNow().notNull(),
},table=>[uniqueIndex('question_editorial_history_question_id_revision_key').on(table.questionId,table.revision)]).enableRLS();
export const adminAuditEvents=pgTable('admin_audit_events',{
 id:uuid('id').defaultRandom().primaryKey(),actorId:uuid('actor_id').references(()=>profiles.id),action:text('action').notNull(),entityId:uuid('entity_id'),details:jsonb('details').default({}).notNull(),createdAt:timestamp('created_at',{withTimezone:true}).defaultNow().notNull(),
},table=>[index('admin_audit_created_idx').on(table.createdAt,table.id)]).enableRLS();
export const curriculumTopicMappings=pgTable('curriculum_topic_mappings',{
 topicId:uuid('topic_id').primaryKey().references(()=>topics.id,{onDelete:'cascade'}),parentTopicId:uuid('parent_topic_id').references(()=>topics.id,{onDelete:'set null'}),sourceSubject:text('source_subject').notNull(),sourceUrl:text('source_url').notNull(),sourceHash:text('source_hash').notNull(),pageNumber:integer('page_number').notNull(),aliases:jsonb('aliases').default([]).notNull(),reviewedBy:uuid('reviewed_by').references(()=>profiles.id),reviewedAt:timestamp('reviewed_at',{withTimezone:true}),createdAt:timestamp('created_at',{withTimezone:true}).defaultNow().notNull(),
}).enableRLS();

export const questionImportReferences=pgTable('question_import_references',{subjectId:uuid('subject_id').references(()=>subjects.id).notNull(),externalReference:text('external_reference').notNull(),questionId:uuid('question_id').references(()=>questions.id).notNull(),requestHash:text('request_hash').notNull()},table=>[primaryKey({columns:[table.subjectId,table.externalReference]})]).enableRLS();

export const passageImportReferences=pgTable('passage_import_references',{subjectId:uuid('subject_id').references(()=>subjects.id).notNull(),externalReference:text('external_reference').notNull(),passageId:uuid('passage_id').references(()=>passages.id).notNull()},table=>[primaryKey({columns:[table.subjectId,table.externalReference]})]).enableRLS();

export const dailyPracticeSessions=pgTable('daily_practice_sessions',{userId:uuid('user_id').references(()=>profiles.id).notNull(),practiceDateWat:date('practice_date_wat').notNull(),attemptId:uuid('attempt_id').references(()=>attempts.id),createdAt:timestamp('created_at',{withTimezone:true}).defaultNow().notNull()},t=>[primaryKey({columns:[t.userId,t.practiceDateWat]})]).enableRLS();
export const scoredResponseEvents=pgTable('scored_response_events',{attemptId:uuid('attempt_id').references(()=>attempts.id).notNull(),questionId:uuid('question_id').references(()=>questions.id).notNull(),userId:uuid('user_id').references(()=>profiles.id).notNull(),subjectId:uuid('subject_id').references(()=>subjects.id).notNull(),topicId:uuid('topic_id').references(()=>topics.id).notNull(),mode:attemptModeEnum('mode').notNull(),answered:boolean('answered').notNull(),isCorrect:boolean('is_correct').notNull(),difficulty:text('difficulty').notNull(),editorialRevision:integer('editorial_revision').default(1).notNull(),scoredAt:timestamp('scored_at',{withTimezone:true}).defaultNow().notNull()},t=>[primaryKey({columns:[t.attemptId,t.questionId]})]).enableRLS();

export const assessmentReadingTexts=pgTable('assessment_reading_texts',{id:uuid('id').defaultRandom().primaryKey(),cycleYear:integer('cycle_year').notNull(),title:text('title').notNull(),author:text('author').notNull(),sourceUrl:text('source_url').notNull(),reviewed:boolean('reviewed').default(false).notNull()},t=>[uniqueIndex('reading_cycle_title').on(t.cycleYear,t.title)]).enableRLS();
export const assessmentBlueprints=pgTable('assessment_blueprints',{id:uuid('id').defaultRandom().primaryKey(),subjectId:uuid('subject_id').references(()=>subjects.id).notNull(),cycleYear:integer('cycle_year').notNull(),title:text('title').notNull(),version:integer('version').default(1).notNull(),status:text('status').default('draft').notNull(),totalQuestions:integer('total_questions').notNull(),durationMinutes:integer('duration_minutes').notNull(),readingTextId:uuid('reading_text_id').references(()=>assessmentReadingTexts.id),sourceUrl:text('source_url').notNull(),overlapLimit:numeric('overlap_limit').default('0.5').notNull(),difficultyTargets:jsonb('difficulty_targets').notNull(),createdAt:timestamp('created_at',{withTimezone:true}).defaultNow().notNull()},t=>[uniqueIndex('blueprint_subject_cycle_version').on(t.subjectId,t.cycleYear,t.version)]).enableRLS();
export const assessmentCells=pgTable('assessment_cells',{id:uuid('id').defaultRandom().primaryKey(),blueprintId:uuid('blueprint_id').references(()=>assessmentBlueprints.id).notNull(),code:text('code').notNull(),title:text('title').notNull(),kind:text('kind').notNull(),requiredCount:integer('required_count').notNull(),position:integer('position').notNull()},t=>[uniqueIndex('cell_blueprint_code').on(t.blueprintId,t.code)]).enableRLS();
export const assessmentGroups=pgTable('assessment_groups',{id:uuid('id').defaultRandom().primaryKey(),subjectId:uuid('subject_id').references(()=>subjects.id).notNull(),passageId:uuid('passage_id').references(()=>passages.id).notNull(),kind:text('kind').notNull(),title:text('title').notNull(),reviewed:boolean('reviewed').default(false).notNull()}).enableRLS();
export const questionAssessmentClassifications=pgTable('question_assessment_classifications',{blueprintId:uuid('blueprint_id').references(()=>assessmentBlueprints.id).notNull(),questionId:uuid('question_id').references(()=>questions.id).notNull(),cellId:uuid('cell_id').references(()=>assessmentCells.id).notNull(),groupId:uuid('group_id').references(()=>assessmentGroups.id),groupPosition:integer('group_position'),readingTextId:uuid('reading_text_id').references(()=>assessmentReadingTexts.id),chapter:text('chapter'),contentFamily:text('content_family').notNull()},t=>[primaryKey({columns:[t.blueprintId,t.questionId]})]).enableRLS();
export const assessmentBlueprintTemplates=pgTable('assessment_blueprint_templates',{id:text('id').primaryKey(),title:text('title').notNull(),totalQuestions:integer('total_questions').notNull(),cycleYear:integer('cycle_year'),sourceUrl:text('source_url').notNull(),cells:jsonb('cells').notNull()}).enableRLS();

export const studyEvidencePolicy=pgTable('study_evidence_policy',{id:boolean('id').primaryKey().default(true),earlySample:integer('early_sample').default(5).notNull(),confidentSample:integer('confident_sample').default(10).notNull(),confidentSessions:integer('confident_sessions').default(2).notNull(),weakBelow:integer('weak_below').default(65).notNull(),strongAt:integer('strong_at').default(75).notNull()}).enableRLS();

// ==========================================
// 8. Premium Study Schedule, Daily Goals, Streaks & Web Push Reminders
// ==========================================
export const studySchedules = pgTable('study_schedules', {
  userId: uuid('user_id').primaryKey().references(() => profiles.id, { onDelete: 'cascade' }),
  enabled: boolean('enabled').default(false).notNull(),
  goalType: text('goal_type').default('questions').notNull(),
  dailyGoal: integer('daily_goal').default(10).notNull(),
  pendingDailyGoal: integer('pending_daily_goal'),
  pendingGoalEffectiveDate: date('pending_goal_effective_date'),
  reminderEnabled: boolean('reminder_enabled').default(false).notNull(),
  reminderLocalTime: text('reminder_local_time').default('19:00').notNull(),
  timeZone: text('time_zone').default('Africa/Lagos').notNull(),
  pendingTimeZone: text('pending_time_zone'),
  pendingTimeZoneEffectiveDate: date('pending_time_zone_effective_date'),
  policyVersion: integer('policy_version').default(1).notNull(),
  revision: integer('revision').default(1).notNull(),
  nextReminderAt: timestamp('next_reminder_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index('study_schedules_due_idx').on(table.enabled, table.reminderEnabled, table.nextReminderAt),
]).enableRLS();

export const studyGoalDays = pgTable('study_goal_days', {
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  localDate: date('local_date').notNull(),
  targetQuestions: integer('target_questions').notNull(),
  timeZone: text('time_zone').notNull(),
  policyVersion: integer('policy_version').default(1).notNull(),
  acceptedCount: integer('accepted_count').default(0).notNull(),
  qualifiedAt: timestamp('qualified_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  primaryKey({ columns: [table.userId, table.localDate] }),
  index('study_goal_days_user_qualified_idx').on(table.userId, table.qualifiedAt, table.localDate),
]).enableRLS();

export const studyGoalEvents = pgTable('study_goal_events', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  questionId: uuid('question_id').references(() => questions.id, { onDelete: 'cascade' }).notNull(),
  localDate: date('local_date').notNull(),
  attemptId: uuid('attempt_id').references(() => attempts.id, { onDelete: 'cascade' }).notNull(),
  mode: attemptModeEnum('mode').notNull(),
  acceptedAt: timestamp('accepted_at', { withTimezone: true }).defaultNow().notNull(),
  policyVersion: integer('policy_version').default(1).notNull(),
}, (table) => [
  uniqueIndex('study_goal_events_user_question_date_key').on(table.userId, table.questionId, table.localDate),
  index('study_goal_events_user_date_idx').on(table.userId, table.localDate),
]).enableRLS();

export const studyStreakSummaries = pgTable('study_streak_summaries', {
  userId: uuid('user_id').primaryKey().references(() => profiles.id, { onDelete: 'cascade' }),
  currentStreak: integer('current_streak').default(0).notNull(),
  bestStreak: integer('best_streak').default(0).notNull(),
  lastQualifiedDate: date('last_qualified_date'),
  revision: integer('revision').default(1).notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}).enableRLS();

export const webPushSubscriptions = pgTable('web_push_subscriptions', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  endpointHash: text('endpoint_hash').notNull().unique(),
  endpoint: text('endpoint').notNull(),
  p256dh: text('p256dh').notNull(),
  authSecret: text('auth_secret').notNull(),
  vapidVersion: integer('vapid_version').default(1).notNull(),
  deviceLabel: text('device_label').default('Study device').notNull(),
  environment: text('environment').default('browser').notNull(),
  enabled: boolean('enabled').default(true).notNull(),
  disabledReason: text('disabled_reason'),
  lastSeenAt: timestamp('last_seen_at', { withTimezone: true }).defaultNow().notNull(),
  lastTestSentAt: timestamp('last_test_sent_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex('web_push_subscriptions_endpoint_hash_key').on(table.endpointHash),
  index('web_push_subscriptions_user_enabled_idx').on(table.userId, table.enabled),
]).enableRLS();

export const studyReminderOccurrences = pgTable('study_reminder_occurrences', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  localDate: date('local_date').notNull(),
  reminderSlot: text('reminder_slot').default('daily').notNull(),
  scheduleRevision: integer('schedule_revision').notNull(),
  scheduledFor: timestamp('scheduled_for', { withTimezone: true }).notNull(),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  state: text('state').default('claimed').notNull(),
  leaseOwner: text('lease_owner'),
  leasedUntil: timestamp('leased_until', { withTimezone: true }),
  retryCount: integer('retry_count').default(0).notNull(),
  nextRetryAt: timestamp('next_retry_at', { withTimezone: true }),
  skipReason: text('skip_reason'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex('study_reminder_occurrences_unique_slot_key').on(
    table.userId,
    table.localDate,
    table.reminderSlot,
    table.scheduleRevision
  ),
  index('study_reminder_occurrences_state_lease_idx').on(table.state, table.leasedUntil, table.nextRetryAt),
]).enableRLS();

export const studyReminderDeliveries = pgTable('study_reminder_deliveries', {
  id: uuid('id').defaultRandom().primaryKey(),
  occurrenceId: uuid('occurrence_id').references(() => studyReminderOccurrences.id, { onDelete: 'cascade' }).notNull(),
  subscriptionId: uuid('subscription_id').references(() => webPushSubscriptions.id, { onDelete: 'cascade' }).notNull(),
  state: text('state').default('queued').notNull(),
  providerStatus: integer('provider_status'),
  errorCode: text('error_code'),
  retryCount: integer('retry_count').default(0).notNull(),
  nextRetryAt: timestamp('next_retry_at', { withTimezone: true }),
  acceptedAt: timestamp('accepted_at', { withTimezone: true }),
  lastAttemptAt: timestamp('last_attempt_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex('study_reminder_deliveries_occurrence_sub_key').on(table.occurrenceId, table.subscriptionId),
]).enableRLS();

// ==========================================
// 12. B2B Institutional & School Cohort Models
// ==========================================
export const schools = pgTable('schools', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  slug: text('slug').notNull().unique(),
  code: text('code').notNull().unique(), // e.g. 'SCH-XYZ123'
  type: text('type').default('secondary_school').notNull(), // 'secondary_school' | 'tutorial_centre' | 'cbt_training_hub' | 'state_ministry_partner'
  state: text('state').notNull(),
  adminId: uuid('admin_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  contactPhone: text('contact_phone'),
  contactEmail: text('contact_email'),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex('schools_slug_idx').on(table.slug),
  uniqueIndex('schools_code_idx').on(table.code),
  index('schools_state_idx').on(table.state),
]).enableRLS();

export const schoolMembers = pgTable('school_members', {
  id: uuid('id').defaultRandom().primaryKey(),
  schoolId: uuid('school_id').references(() => schools.id, { onDelete: 'cascade' }).notNull(),
  userId: uuid('user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  role: text('role').default('owner').notNull(), // 'owner' | 'admin' | 'teacher'
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex('school_members_unique_user_idx').on(table.schoolId, table.userId),
]).enableRLS();

export const schoolStudents = pgTable('school_students', {
  id: uuid('id').defaultRandom().primaryKey(),
  schoolId: uuid('school_id').references(() => schools.id, { onDelete: 'cascade' }).notNull(),
  studentUserId: uuid('student_user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  studentIdentifier: text('student_identifier'), // e.g. admission or roll number
  ingestionMethod: text('ingestion_method').default('manual').notNull(), // 'manual' | 'csv' | 'link'
  licenseStatus: text('license_status').default('inactive').notNull(), // 'active' | 'inactive' | 'expired'
  licenseExpiresAt: timestamp('license_expires_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex('school_students_unique_user_idx').on(table.schoolId, table.studentUserId),
  uniqueIndex('school_students_student_user_unique_idx').on(table.studentUserId),
  index('school_students_school_license_idx').on(table.schoolId, table.licenseStatus),
]).enableRLS();

export const schoolOrders = pgTable('school_orders', {
  id: uuid('id').defaultRandom().primaryKey(),
  schoolId: uuid('school_id').references(() => schools.id, { onDelete: 'cascade' }).notNull(),
  reference: text('reference').notNull().unique(), // Paystack reference e.g. SCH-ORD-...
  studentCount: integer('student_count').notNull(),
  durationMonths: integer('duration_months').notNull(),
  ratePerStudentKobo: integer('rate_per_student_kobo').default(150000).notNull(), // ₦1,500
  totalAmountKobo: integer('total_amount_kobo').notNull(),
  status: text('status').default('pending').notNull(), // 'pending' | 'processing' | 'completed' | 'failed'
  paystackPayload: jsonb('paystack_payload'),
  metadata: jsonb('metadata'), // Array of target student user IDs
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  settledAt: timestamp('settled_at', { withTimezone: true }),
}, (table) => [
  uniqueIndex('school_orders_reference_idx').on(table.reference),
  index('school_orders_school_idx').on(table.schoolId),
]).enableRLS();

export const schoolActivationJobs = pgTable('school_activation_jobs', {
  id: uuid('id').defaultRandom().primaryKey(),
  orderId: uuid('order_id').references(() => schoolOrders.id, { onDelete: 'cascade' }).notNull(),
  studentUserId: uuid('student_user_id').references(() => profiles.id, { onDelete: 'cascade' }).notNull(),
  durationMonths: integer('duration_months').notNull(),
  status: text('status').default('queued').notNull(), // 'queued' | 'processing' | 'completed' | 'failed'
  retryCount: integer('retry_count').default(0).notNull(),
  lastError: text('last_error'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex('school_activation_jobs_order_student_idx').on(table.orderId, table.studentUserId),
  index('school_activation_jobs_order_idx').on(table.orderId),
  index('school_activation_jobs_status_idx').on(table.status),
]).enableRLS();

export const schoolMocks = pgTable('school_mocks', {
  id: uuid('id').defaultRandom().primaryKey(),
  schoolId: uuid('school_id').references(() => schools.id, { onDelete: 'cascade' }).notNull(),
  title: text('title').notNull(),
  scheduledStart: timestamp('scheduled_start', { withTimezone: true }).notNull(),
  durationMinutes: integer('duration_minutes').default(120).notNull(),
  questionCount: integer('question_count').default(180).notNull(),
  status: text('status').default('active').notNull(), // 'scheduled' | 'active' | 'completed' | 'archived'
  windowBufferMinutes: integer('window_buffer_minutes').default(30).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index('school_mocks_school_status_idx').on(table.schoolId, table.status),
  index('school_mocks_school_created_idx').on(table.schoolId, table.createdAt),
]).enableRLS();

// ==========================================
// 12. Blog & Editorial News Engine
// ==========================================
export const blogPosts = pgTable('blog_posts', {
  id: uuid('id').defaultRandom().primaryKey(),
  title: text('title').notNull(),
  slug: text('slug').notNull().unique(),
  excerpt: text('excerpt').notNull(),
  content: text('content').notNull(), // Markdown + KaTeX math
  category: blogCategoryEnum('category').notNull(),
  status: blogPostStatusEnum('status').default('draft').notNull(),
  featuredImage: text('featured_image'),
  authorId: uuid('author_id').references(() => profiles.id, { onDelete: 'set null' }),
  isPinned: boolean('is_pinned').default(false).notNull(), // Pinned student dashboard announcement
  targetSubjectId: uuid('target_subject_id').references(() => subjects.id, { onDelete: 'set null' }),
  readingTimeMinutes: integer('reading_time_minutes').default(3).notNull(),
  viewsCount: integer('views_count').default(0).notNull(),
  publishedAt: timestamp('published_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  uniqueIndex('blog_posts_slug_idx').on(table.slug),
  index('blog_posts_status_published_idx').on(table.status, table.publishedAt),
  index('blog_posts_category_idx').on(table.category),
  index('blog_posts_pinned_idx').on(table.isPinned),
]).enableRLS();
