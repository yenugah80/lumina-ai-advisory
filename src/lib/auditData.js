// Audit form data — ported from lumina-backend/frontend/src/constants.ts

export const INDUSTRIES = [
  ["Healthcare", "Healthcare"],
  ["Finance / Banking", "Finance / Banking"],
  ["E-commerce", "E-commerce"],
  ["Logistics", "Logistics"],
  ["Real Estate", "Real Estate"],
  ["Legal", "Legal"],
  ["Education", "Education"],
  ["Travel / Hospitality", "Travel / Hospitality"],
  ["Recruiting / Staffing", "Recruiting / Staffing"],
  ["Insurance", "Insurance"],
  ["Professional Services", "Professional Services"],
  ["SaaS / Tech", "SaaS / Tech"],
  ["Home Services", "Home Services"],
  ["Manufacturing", "Manufacturing"],
  ["Other", "Other"],
];

export const BUSINESS_MODELS = [
  ["b2b", "B2B"],
  ["b2c", "B2C"],
  ["services", "Services"],
  ["saas", "Subscription / SaaS"],
  ["marketplace", "Marketplace"],
  ["other", "Other"],
];

export const TEAM_SIZES = [["1-5", "1-5"], ["6-20", "6-20"], ["21-50", "21-50"], ["50+", "50+"]];
export const ROLES = [["founder", "Founder"], ["manager", "Manager"], ["sales_team", "Sales team"], ["support_team", "Support team"], ["ops_team", "Operations team"]];
export const RESPONSE_TIMES = [["lt5", "<5 minutes"], ["5to30", "5-30 minutes"], ["30to120", "30-120 minutes"], ["hours", "Same day (hours)"], ["days", "1+ day"]];
export const FOLLOW_UPS = [["0", "None"], ["1", "1 touch"], ["2to3", "2-3 touches"], ["4plus", "4+ touches"]];
export const UNANSWERED = [["0to10", "Low (0-10%)"], ["10to30", "Medium (10-30%)"], ["30plus", "High (30%+)"]];
export const GROWTH_CHANNELS = [["inbound", "Customers come to us"], ["outbound", "We reach out first"], ["referrals", "Partners or referrals"], ["mixed", "A mix of channels"]];
export const CUSTOMER_CHANNELS = [["email", "Email"], ["whatsapp", "WhatsApp"], ["calls", "Calls"], ["crm", "CRM"], ["mixed", "Mixed"]];
export const STRUCTURED_LEVELS = [["yes", "Yes"], ["partial", "Partially"], ["no", "No"]];
export const CONNECTABLE_OPTIONS = [["yes", "Yes"], ["not_sure", "Not sure"], ["no", "No"]];
export const GOALS_OPTIONS = [["growth", "Increase revenue"], ["cost_reduction", "Save time"], ["reduce_errors", "Reduce errors"], ["scale", "Scale without hiring"]];
export const TIME_BUCKETS = [["lt1", "<1 min"], ["1to5", "1-5 min"], ["5to15", "5-15 min"], ["15plus", "15+ min"]];
export const DELAY_BUCKETS = [["instant", "Instant"], ["minutes", "Within minutes"], ["hours", "Within hours"], ["days", "1+ day"]];
export const ORDER_EXCEPTION_RATES = [["lt5", "Low (<5%)"], ["5to15", "Moderate (5-15%)"], ["15plus", "High (15%+)"]];

export const STEPS = [
  { title: "Business snapshot", subtitle: "Basic business context." },
  { title: "Revenue and flow", subtitle: "Capture the operating baseline." },
  { title: "Core workflows", subtitle: "Choose the one workflow to audit first." },
  { title: "Workload", subtitle: "Quantify the selected workflow." },
  { title: "Systems and goal", subtitle: "Capture the systems and priority for the selected workflow." },
];

// ─── Workflow builder helpers ──────────────────────────────────────────────

const MIXED_SOURCES = [["email", "Email"], ["crm", "CRM"], ["portal", "Portal"], ["mixed", "Mixed"]];

function wf(id, title, desc, activity, taskType, dataType, details) {
  return { id, title, desc, activity, task_type: taskType, data_type: dataType, details };
}

function det(source, next, sourceOptions, nextOptions) {
  return [
    { key: "source", label: source, options: sourceOptions },
    { key: "next_step", label: next, options: nextOptions },
    { key: "owner", label: "Owner", options: ROLES },
  ];
}

// ─── Workflow definitions by industry ──────────────────────────────────────

const SERVICE_WORKFLOWS = [
  wf("inbound_leads", "Inbound inquiries", "New inquiries need a fast first reply.", "sales", "lead_processing", "text", det("Where do inquiries start?", "What happens next?", [["website", "Website"], ["email", "Email"], ["referrals", "Referrals"], ["mixed", "Mixed"]], [["reply", "Reply"], ["call", "Call"], ["qualify", "Qualify"], ["proposal", "Prepare proposal"]])),
  wf("proposal_workflow", "Quotes and proposals", "Pricing, scope, or proposal creation before close.", "sales", "document_work", "documents", det("What starts proposal work?", "What happens next?", [["qualified_request", "Qualified request"], ["call_notes", "Call notes"], ["email", "Email"], ["crm", "CRM"]], [["review", "Review"], ["send_offer", "Send offer"], ["followup", "Follow-up"], ["revise", "Revise"]])),
  wf("support", "Client messages and follow-up", "Updates, questions, and client nudges.", "support", "client_response", "text", det("Where do messages happen?", "What happens next?", [["email", "Email"], ["whatsapp", "WhatsApp"], ["calls", "Calls"], ["mixed", "Mixed"]], [["answer", "Answer"], ["followup", "Follow-up"], ["handoff", "Handoff"], ["meeting", "Book meeting"]])),
  wf("ops", "Project coordination", "Internal handoffs, approvals, and status chasing.", "operations", "coordination", "mixed", det("What triggers coordination?", "What happens next?", MIXED_SOURCES, [["status", "Status update"], ["handoff", "Handoff"], ["approval", "Approval"], ["meeting", "Internal sync"]])),
  wf("document_processing", "Forms and document intake", "Review forms, missing info, and admin entry.", "operations", "document_work", "documents", det("What comes in?", "What happens next?", [["forms", "Forms"], ["documents", "Documents"], ["attachments", "Attachments"], ["mixed", "Mixed"]], [["review", "Review"], ["data_entry", "Data entry"], ["request_info", "Request info"], ["route", "Route"]])),
];

const SAAS_WORKFLOWS = [
  wf("inbound_leads", "Inbound demo requests", "Handle demo and sales requests quickly.", "sales", "lead_processing", "text", det("Where do requests come from?", "What happens next?", [["website", "Website"], ["product", "Product"], ["chat", "Chat"], ["mixed", "Mixed"]], [["qualify", "Qualify"], ["demo", "Book demo"], ["route", "Route"], ["followup", "Follow-up"]])),
  wf("outbound_outreach", "Outbound sequences", "Cold outbound and reply handling.", "sales", "messaging", "text", det("Where does outreach happen?", "What happens next?", [["email", "Email"], ["linkedin", "LinkedIn"], ["crm", "Sales tool"], ["mixed", "Mixed"]], [["reply", "Manual reply"], ["meeting", "Book meeting"], ["route", "Route"], ["stop", "Stop sequence"]])),
  wf("proposal_workflow", "Pricing and security reviews", "Commercial, pricing, or security packages.", "sales", "document_work", "documents", det("What starts this work?", "What happens next?", [["demo", "Qualified demo"], ["pricing", "Pricing request"], ["security", "Security review"], ["mixed", "Mixed"]], [["review", "Review"], ["send_offer", "Send package"], ["followup", "Follow-up"], ["approve", "Approve"]])),
  wf("support", "Support issues", "Recurring support questions and issue replies.", "support", "client_response", "text", det("Where do issues appear?", "What happens next?", [["helpdesk", "Helpdesk"], ["chat", "Chat"], ["email", "Email"], ["mixed", "Mixed"]], [["resolve", "Resolve"], ["escalate", "Escalate"], ["followup", "Follow-up"], ["close", "Close"]])),
  wf("ops", "Sales to onboarding handoff", "Move closed deals into onboarding and setup.", "operations", "coordination", "mixed", det("What triggers the handoff?", "What happens next?", [["won_deal", "Won deal"], ["trial", "Converted trial"], ["crm", "CRM stage"], ["mixed", "Mixed"]], [["setup", "Setup"], ["onboarding", "Onboarding"], ["status", "Status update"], ["handoff", "Handoff"]])),
];

const HEALTHCARE_WORKFLOWS = [
  wf("referral_intake", "Patient access intake", "Handle new patient requests, referrals, and first-step intake work.", "sales", "lead_processing", "text", det("Where does the case enter the workflow?", "What happens next?", [["patient_contact", "Patient call or message"], ["referrals", "Referral"], ["portal", "Website or portal"], ["fax_email", "Fax or email"]], [["qualify", "Review and qualify"], ["request_info", "Request missing info"], ["schedule", "Route to scheduling"], ["route", "Route to next team"]])),
  wf("patient_scheduling", "Patient scheduling", "Coordinate visits, confirmations, reminders, and reschedules.", "operations", "coordination", "mixed", det("What usually starts scheduling?", "What happens next?", [["verified_referral", "Verified referral"], ["provider_request", "Provider request"], ["patient_reply", "Patient reply"], ["mixed", "Mixed"]], [["schedule", "Book appointment"], ["confirm", "Confirm slot"], ["reschedule", "Reschedule"], ["handoff", "Hand off to next step"]])),
  wf("benefits_eligibility", "Benefits and eligibility", "Check coverage, benefits, authorization needs, and estimate requirements.", "operations", "document_work", "documents", det("What starts this review?", "What happens next?", [["new_case", "New case"], ["patient_request", "Patient request"], ["payer_check", "Payer check"], ["mixed", "Mixed"]], [["review", "Review coverage"], ["request_info", "Request missing info"], ["estimate", "Prepare estimate"], ["schedule", "Clear for scheduling"]])),
  wf("missing_information_followup", "Missing information follow-up", "Chase missing documents, authorizations, and incomplete intake items.", "support", "client_response", "text", det("Who needs the follow-up?", "What happens next?", [["patient", "Patient"], ["referrer", "Referrer"], ["payer", "Payer"], ["mixed", "Mixed"]], [["followup", "Follow up"], ["status", "Send status update"], ["schedule", "Move back to scheduling"], ["close", "Close case"]])),
  wf("clinical_documents", "Clinical documents", "Review forms, uploads, referral packets, and supporting clinical documents.", "operations", "document_work", "documents", det("What documents come in?", "What happens next?", [["patient_forms", "Patient forms"], ["medical_records", "Medical records"], ["referral_packet", "Referral packet"], ["mixed", "Mixed"]], [["review", "Review"], ["data_entry", "Enter into system"], ["request_info", "Request missing item"], ["route", "Route to next owner"]])),
  wf("care_coordination", "Care / case coordination", "Coordinate the handoff between intake, authorization, scheduling, and follow-up teams.", "operations", "coordination", "mixed", det("What triggers coordination?", "What happens next?", [["intake_complete", "Intake complete"], ["authorization", "Authorization stage"], ["provider_request", "Provider request"], ["mixed", "Mixed"]], [["handoff", "Hand off"], ["status", "Send status update"], ["escalate", "Escalate blocker"], ["close", "Close step"]])),
];

const LEGAL_WORKFLOWS = [
  wf("matter_intake", "Matter intake and conflict check", "Handle new inquiries, run first qualification, and clear the matter for next-step review.", "sales", "lead_processing", "text", det("Where does new matter demand start?", "What happens next?", [["website", "Website"], ["referrals", "Referrals"], ["email", "Email"], ["calls", "Calls"]], [["qualify", "Qualify matter"], ["conflict", "Run conflict check"], ["request_docs", "Request documents"], ["meeting", "Book consultation"]])),
  wf("consultation_scheduling", "Consultation scheduling", "Coordinate consultations, confirmations, reminders, and reschedules.", "operations", "coordination", "mixed", det("What usually starts scheduling?", "What happens next?", [["qualified_matter", "Qualified matter"], ["attorney_request", "Attorney request"], ["client_reply", "Client reply"], ["mixed", "Mixed"]], [["schedule", "Book consultation"], ["confirm", "Confirm time"], ["reschedule", "Reschedule"], ["handoff", "Hand off to attorney"]])),
  wf("engagement_scoping", "Engagement letters and scope", "Prepare engagement terms, fee proposals, and scope documents.", "sales", "document_work", "documents", det("What starts engagement work?", "What happens next?", [["qualified_matter", "Qualified matter"], ["consultation_notes", "Consultation notes"], ["partner_request", "Partner request"], ["mixed", "Mixed"]], [["review", "Review terms"], ["send_offer", "Send engagement letter"], ["revise", "Revise scope"], ["followup", "Follow up"]])),
  wf("matter_documents", "Matter documents and review", "Collect forms, disclosures, signatures, and matter-specific supporting documents.", "operations", "document_work", "documents", det("What documents usually arrive?", "What happens next?", [["client_docs", "Client documents"], ["court_forms", "Court forms"], ["contracts", "Contracts"], ["mixed", "Mixed"]], [["review", "Review documents"], ["request_info", "Request missing item"], ["route", "Route to reviewer"], ["archive", "Archive"]])),
  wf("client_updates", "Client updates and follow-up", "Keep clients informed, chase missing information, and move the matter forward.", "support", "client_response", "text", det("Where do client updates happen?", "What happens next?", [["email", "Email"], ["calls", "Calls"], ["crm", "CRM"], ["mixed", "Mixed"]], [["followup", "Follow up"], ["status", "Send status update"], ["meeting", "Book meeting"], ["close", "Close or archive"]])),
  wf("matter_coordination", "Matter coordination and deadlines", "Coordinate handoffs, approvals, filings, and internal next steps across the matter.", "operations", "coordination", "mixed", det("What triggers coordination?", "What happens next?", [["new_matter", "New matter"], ["review_stage", "Review stage"], ["filing_deadline", "Filing deadline"], ["mixed", "Mixed"]], [["handoff", "Hand off"], ["status", "Send status update"], ["approval", "Get approval"], ["close", "Close step"]])),
];

const INSURANCE_WORKFLOWS = [
  wf("submission_intake", "Submission / quote intake", "Handle new submissions, quote requests, and first-step qualification.", "sales", "lead_processing", "text", det("Where do submissions start?", "What happens next?", [["broker", "Broker"], ["website", "Website"], ["email", "Email"], ["calls", "Calls"]], [["qualify", "Qualify case"], ["request_docs", "Request documents"], ["review", "Route to review"], ["quote", "Prepare quote"]])),
  wf("underwriting_documents", "Underwriting documents", "Collect loss runs, applications, schedules, and underwriting support documents.", "operations", "document_work", "documents", det("What documents usually arrive?", "What happens next?", [["applications", "Applications"], ["loss_runs", "Loss runs"], ["supplementals", "Supplemental forms"], ["mixed", "Mixed"]], [["review", "Review documents"], ["request_info", "Request missing item"], ["route", "Route to underwriter"], ["archive", "Archive"]])),
  wf("quote_preparation", "Quote / proposal preparation", "Prepare quote options, policy terms, and commercial comparisons.", "sales", "document_work", "documents", det("What starts quote work?", "What happens next?", [["qualified_submission", "Qualified submission"], ["renewal_case", "Renewal case"], ["broker_request", "Broker request"], ["mixed", "Mixed"]], [["send_quote", "Send quote"], ["revise", "Revise terms"], ["followup", "Follow up"], ["bind", "Move to bind"]])),
  wf("binding_issuance", "Binding / policy issuance", "Coordinate approvals, bind coverage, and issue the policy or package.", "operations", "coordination", "mixed", det("What starts binding work?", "What happens next?", [["accepted_quote", "Accepted quote"], ["approval", "Approval received"], ["binder_request", "Binder request"], ["mixed", "Mixed"]], [["approve", "Approve and bind"], ["issue", "Issue policy"], ["handoff", "Hand off to servicing"], ["close", "Close case"]])),
  wf("renewal_followup", "Renewal follow-up", "Chase renewal decisions, missing information, and quote responses before the case goes cold.", "support", "client_response", "text", det("Who needs the follow-up?", "What happens next?", [["broker", "Broker"], ["client", "Client"], ["renewal_case", "Renewal case"], ["mixed", "Mixed"]], [["followup", "Follow up"], ["status", "Send status update"], ["request_docs", "Request missing item"], ["close", "Close or bind"]])),
  wf("broker_client_service", "Broker / client service", "Handle status questions, policy updates, and routine servicing requests.", "support", "client_response", "text", det("Where do service requests happen?", "What happens next?", [["email", "Email"], ["calls", "Calls"], ["crm", "CRM"], ["portal", "Portal"]], [["status", "Send status update"], ["answer", "Answer request"], ["escalate", "Escalate issue"], ["close", "Close case"]])),
];

const FINANCE_WORKFLOWS = [
  wf("case_intake", "Application / case intake", "Handle new applications, inquiries, and first-step case qualification.", "sales", "lead_processing", "text", det("Where do new cases start?", "What happens next?", [["website", "Website"], ["partner_referral", "Partner referral"], ["email", "Email"], ["calls", "Calls"]], [["qualify", "Qualify case"], ["request_docs", "Request documents"], ["review", "Route to review"], ["book_call", "Book call"]])),
  wf("kyc_documents", "KYC and document review", "Collect and verify KYC, statements, and required supporting documents.", "operations", "document_work", "documents", det("What documents usually arrive?", "What happens next?", [["kyc_docs", "KYC documents"], ["applications", "Application pack"], ["statements", "Statements"], ["mixed", "Mixed"]], [["review", "Review documents"], ["request_info", "Request missing item"], ["route", "Route to next owner"], ["archive", "Archive"]])),
  wf("approval_review", "Case review and approval", "Move the case through underwriting, review, and approval steps.", "operations", "coordination", "mixed", det("What starts review work?", "What happens next?", [["new_application", "New application"], ["underwriting", "Underwriting review"], ["approval_needed", "Approval needed"], ["mixed", "Mixed"]], [["review", "Review case"], ["approve", "Approve"], ["handoff", "Hand off"], ["request_info", "Request more information"]])),
  wf("offer_packaging", "Offer and term preparation", "Prepare terms, approval cases, term sheets, and final client offers.", "sales", "document_work", "documents", det("What starts offer work?", "What happens next?", [["approved_case", "Approved case"], ["advisor_request", "Advisor request"], ["review_notes", "Review notes"], ["mixed", "Mixed"]], [["send_offer", "Send offer"], ["revise", "Revise terms"], ["followup", "Follow up"], ["close", "Close or fund"]])),
  wf("client_updates", "Client updates and follow-up", "Keep clients informed on application, approval, and missing items.", "support", "client_response", "text", det("Where do client updates happen?", "What happens next?", [["email", "Email"], ["calls", "Calls"], ["crm", "CRM"], ["mixed", "Mixed"]], [["status", "Send status update"], ["request_docs", "Request missing item"], ["followup", "Follow up"], ["close", "Close case"]])),
  wf("case_coordination", "Case coordination", "Coordinate handoffs between sales, review, approval, and operations teams.", "operations", "coordination", "mixed", det("What triggers coordination?", "What happens next?", [["new_case", "New case"], ["review_stage", "Review stage"], ["approval", "Approval stage"], ["mixed", "Mixed"]], [["handoff", "Hand off"], ["status", "Send status update"], ["approve", "Get approval"], ["close", "Close step"]])),
];

const EDUCATION_WORKFLOWS = [
  wf("inquiry_intake", "Inquiry intake", "Handle new student or parent inquiries and first-step qualification.", "sales", "lead_processing", "text", det("Where do inquiries start?", "What happens next?", [["website", "Website"], ["calls", "Calls"], ["events", "Events"], ["referrals", "Referrals"]], [["reply", "Reply"], ["qualify", "Qualify inquiry"], ["schedule", "Route to tour or interview"], ["followup", "Follow up"]])),
  wf("tour_interview_scheduling", "Tour / interview scheduling", "Coordinate campus tours, interviews, callbacks, and confirmations.", "operations", "coordination", "mixed", det("What usually starts scheduling?", "What happens next?", [["qualified_inquiry", "Qualified inquiry"], ["application_stage", "Application stage"], ["advisor_request", "Advisor request"], ["mixed", "Mixed"]], [["schedule", "Book time slot"], ["confirm", "Confirm attendance"], ["reschedule", "Reschedule"], ["handoff", "Hand off to admissions"]])),
  wf("application_completion_followup", "Application completion follow-up", "Chase incomplete applications, missing forms, and stalled applicants.", "support", "client_response", "text", det("Who needs the follow-up?", "What happens next?", [["student", "Student"], ["parent", "Parent"], ["applicant", "Applicant"], ["mixed", "Mixed"]], [["followup", "Follow up"], ["request_info", "Request missing item"], ["status", "Send status update"], ["close", "Close or withdraw"]])),
  wf("application_document_review", "Application documents and review", "Review applications, transcripts, and required admissions documents.", "operations", "document_work", "documents", det("What documents usually arrive?", "What happens next?", [["applications", "Applications"], ["transcripts", "Transcripts"], ["attachments", "Attachments"], ["mixed", "Mixed"]], [["review", "Review file"], ["request_info", "Request missing item"], ["route", "Route to reviewer"], ["archive", "Archive"]])),
  wf("offer_enrollment_packaging", "Offer and enrollment packaging", "Prepare offers, admissions packets, and enrollment steps.", "sales", "document_work", "documents", det("What starts offer work?", "What happens next?", [["approved_applicant", "Approved applicant"], ["committee_decision", "Committee decision"], ["advisor_request", "Advisor request"], ["mixed", "Mixed"]], [["send_offer", "Send offer"], ["revise", "Revise package"], ["followup", "Follow up"], ["enroll", "Move to enrollment"]])),
  wf("admissions_coordination", "Admissions coordination", "Move applicants across review, interview, decision, and enrollment stages.", "operations", "coordination", "mixed", det("What triggers coordination?", "What happens next?", [["application_stage", "Application stage"], ["interview", "Interview stage"], ["decision", "Decision stage"], ["mixed", "Mixed"]], [["status", "Send status update"], ["handoff", "Hand off"], ["schedule", "Schedule next step"], ["close", "Close stage"]])),
];

const ECOM_WORKFLOWS = [
  wf("presale_inquiries", "Pre-purchase inquiries", "Handle product, shipping, sizing, and policy questions before the order is placed.", "sales", "client_response", "text", det("Where do pre-purchase questions show up?", "What happens next?", [["website_chat", "Website chat"], ["email", "Email"], ["marketplace", "Marketplace inbox"], ["social", "Social or DM"]], [["reply", "Reply"], ["recommend", "Recommend product"], ["followup", "Follow up"], ["close", "Close inquiry"]])),
  wf("order_status_support", "Order status and customer support", "Handle where-is-my-order questions, delivery updates, and routine support requests.", "support", "client_response", "text", det("Where do service messages show up?", "What happens next?", [["helpdesk", "Helpdesk"], ["email", "Email"], ["chat", "Chat"], ["marketplace", "Marketplace inbox"]], [["reply", "Reply"], ["status", "Send status update"], ["escalate", "Escalate issue"], ["close", "Close case"]])),
  wf("returns_refunds", "Returns and refunds", "Process return requests, refund decisions, replacements, and policy-driven resolutions.", "operations", "coordination", "mixed", det("What usually starts a return or refund case?", "What happens next?", [["customer_request", "Customer request"], ["support_queue", "Support queue"], ["return_portal", "Return portal"], ["marketplace_case", "Marketplace case"]], [["review", "Review request"], ["approve_refund", "Approve refund"], ["replace", "Send replacement"], ["close", "Close case"]])),
  wf("fulfillment_exceptions", "Fulfillment exceptions", "Resolve failed delivery, address issues, stockouts, damaged parcels, and carrier exceptions.", "operations", "coordination", "mixed", det("What triggers the exception workflow?", "What happens next?", [["carrier_event", "Carrier event"], ["warehouse_issue", "Warehouse issue"], ["order_system", "Order system"], ["support_handoff", "Support handoff"]], [["resolve", "Resolve issue"], ["customer_update", "Update customer"], ["replace", "Replace or reship"], ["escalate", "Escalate internally"]])),
  wf("claims_return_documents", "Claims and return documents", "Review claim forms, carrier evidence, photos, return reasons, and refund support documents.", "operations", "document_work", "documents", det("What documents come into the workflow?", "What happens next?", [["return_forms", "Return forms"], ["damage_photos", "Damage photos"], ["carrier_claim", "Carrier claim docs"], ["email_attachments", "Email attachments"]], [["review", "Review documents"], ["request_info", "Request missing item"], ["approve", "Approve case"], ["route", "Route to owner"]])),
  wf("order_ops_coordination", "Order ops coordination", "Coordinate handoffs between support, warehouse, carrier, finance, and operations teams.", "operations", "coordination", "mixed", det("What triggers coordination work?", "What happens next?", [["exception_case", "Exception case"], ["refund_case", "Refund case"], ["warehouse_update", "Warehouse update"], ["carrier_issue", "Carrier issue"]], [["handoff", "Hand off to next owner"], ["status", "Send status update"], ["resolve", "Resolve blocker"], ["close", "Close case"]])),
];

const LOGISTICS_WORKFLOWS = [
  wf("load_intake", "Order / load intake", "New shipper requests, tenders, or load opportunities need a fast first touch.", "sales", "lead_processing", "text", det("Where do new opportunities arrive?", "What happens next?", [["load_board", "Load board"], ["shipper_email", "Shipper email"], ["broker_portal", "Broker portal"], ["mixed", "Mixed"]], [["qualify", "Qualify"], ["request_rate", "Check lane or rate"], ["quote", "Send quote"], ["route", "Route internally"]])),
  wf("rate_quote", "Quote / rate", "Check lane economics, pricing, and send a quote or rate confirmation.", "sales", "document_work", "documents", det("What starts quote work?", "What happens next?", [["load_request", "Load request"], ["repeat_lane", "Repeat lane"], ["customer_email", "Customer email"], ["mixed", "Mixed"]], [["send_quote", "Send quote"], ["revise_rate", "Revise rate"], ["followup", "Follow-up"], ["handoff_booking", "Hand off to booking"]])),
  wf("carrier_booking", "Carrier assignment / booking", "Cover the load, confirm capacity, and lock the shipment with the carrier.", "operations", "coordination", "mixed", det("Where does booking work start?", "What happens next?", [["accepted_quote", "Accepted quote"], ["open_load", "Open load"], ["customer_tender", "Customer tender"], ["mixed", "Mixed"]], [["tender_carrier", "Tender to carrier"], ["confirm_capacity", "Confirm capacity"], ["handoff_dispatch", "Hand off to dispatch"], ["close_no_cover", "Close without cover"]])),
  wf("dispatch_execution", "Dispatch", "Manage active loads, dispatch instructions, and live execution handoffs.", "operations", "coordination", "mixed", det("What triggers dispatch work?", "What happens next?", [["booked_load", "Booked load"], ["carrier_confirmed", "Carrier confirmed"], ["driver_assigned", "Driver assigned"], ["mixed", "Mixed"]], [["send_instructions", "Send dispatch instructions"], ["update_status", "Update status"], ["check_call", "Run check call"], ["escalate", "Escalate issue"]])),
  wf("tracking_exception_handling", "Tracking / exception handling", "Track active loads, answer status requests, and resolve service exceptions.", "support", "client_response", "text", det("Where do issues or updates come from?", "What happens next?", [["in_transit_load", "In-transit load"], ["driver_update", "Driver update"], ["customer_request", "Customer request"], ["system_alert", "System alert"]], [["status_update", "Send status update"], ["reschedule", "Reschedule"], ["escalate", "Escalate"], ["close_issue", "Close issue"]])),
  wf("documentation_billing", "Documentation / billing", "Review PODs, rate confirmations, invoices, and billing packages.", "operations", "document_work", "documents", det("What paperwork starts the work?", "What happens next?", [["pod", "POD"], ["rate_confirmation", "Rate confirmation"], ["carrier_invoice", "Carrier invoice"], ["mixed", "Mixed"]], [["review_docs", "Review docs"], ["enter_tms", "Enter into TMS"], ["draft_invoice", "Draft invoice"], ["resolve_mismatch", "Resolve mismatch"]])),
];

const REAL_ESTATE_WORKFLOWS = [
  wf("lead_intake", "Lead / inquiry intake", "Respond to new buyer, seller, renter, or listing inquiries.", "sales", "lead_processing", "text", det("Where do inquiries start?", "What happens next?", [["portal", "Listing portal"], ["website", "Website"], ["referrals", "Referrals"], ["calls", "Calls"]], [["qualify", "Qualify lead"], ["showing", "Book showing or consultation"], ["followup", "Follow up"], ["route", "Route to agent"]])),
  wf("showing_coordination", "Showing coordination", "Schedule showings, confirm attendance, and keep viewing activity moving.", "operations", "coordination", "mixed", det("What usually triggers a showing?", "What happens next?", [["qualified_buyer", "Qualified buyer"], ["new_listing", "New listing"], ["reschedule", "Reschedule request"], ["mixed", "Mixed"]], [["confirm", "Confirm showing"], ["reschedule", "Reschedule"], ["status", "Send update"], ["handoff", "Hand off to agent"]])),
  wf("offer_management", "Offer preparation and review", "Prepare offers, comps, counteroffers, and listing paperwork.", "sales", "document_work", "documents", det("What starts offer work?", "What happens next?", [["showing", "Showing completed"], ["buyer_request", "Buyer request"], ["seller_request", "Seller request"], ["mixed", "Mixed"]], [["send_offer", "Send offer"], ["revise", "Revise terms"], ["review", "Review with client"], ["handoff", "Hand off to transaction"]])),
  wf("transaction_coordination", "Transaction coordination", "Keep the deal moving through inspection, financing, signatures, and closing steps.", "operations", "coordination", "mixed", det("What starts coordination?", "What happens next?", [["accepted_offer", "Accepted offer"], ["inspection", "Inspection stage"], ["title_escrow", "Title or escrow request"], ["mixed", "Mixed"]], [["status", "Send status update"], ["handoff", "Hand off"], ["request_info", "Request missing item"], ["close", "Close transaction"]])),
  wf("compliance_documents", "Documents and compliance", "Collect disclosures, signatures, listing docs, and closing documents.", "operations", "document_work", "documents", det("What documents are handled?", "What happens next?", [["listing_docs", "Listing docs"], ["purchase_contract", "Purchase contract"], ["disclosures", "Disclosures"], ["closing_packet", "Closing packet"]], [["review", "Review"], ["signature", "Get signatures"], ["request_info", "Request missing item"], ["archive", "Archive"]])),
  wf("client_followup", "Client updates and follow-up", "Keep buyers and sellers informed and stop active opportunities going cold.", "support", "client_response", "text", det("Where do updates happen?", "What happens next?", [["email", "Email"], ["calls", "Calls"], ["sms", "SMS or WhatsApp"], ["crm", "CRM"]], [["followup", "Follow up"], ["status", "Send status update"], ["meeting", "Book call"], ["close", "Close or archive"]])),
];

const HOME_SERVICE_WORKFLOWS = [
  wf("inbound_leads", "New job requests", "Respond to inbound service requests and qualify jobs.", "sales", "lead_processing", "text", det("Where do requests come from?", "What happens next?", [["website", "Website"], ["calls", "Calls"], ["ads", "Ads"], ["mixed", "Mixed"]], [["reply", "Reply"], ["quote", "Send quote"], ["book", "Book job"], ["followup", "Follow-up"]])),
  wf("proposal_workflow", "Estimates and quotes", "Build estimates, quotes, and scope clarifications.", "sales", "document_work", "documents", det("What starts this work?", "What happens next?", [["new_request", "New request"], ["site_visit", "Site visit"], ["photo", "Customer photo"], ["mixed", "Mixed"]], [["review", "Review"], ["send_offer", "Send quote"], ["revise", "Revise"], ["book", "Book job"]])),
  wf("ops", "Scheduling and dispatch", "Dispatch crews, confirm jobs, and update schedules.", "operations", "coordination", "mixed", det("What triggers scheduling?", "What happens next?", [["won_job", "Won job"], ["reschedule", "Reschedule"], ["crew_update", "Crew update"], ["mixed", "Mixed"]], [["schedule", "Schedule"], ["dispatch", "Dispatch"], ["status", "Status update"], ["close", "Close"]])),
  wf("support", "Customer updates", "Handle arrival updates, questions, and after-service follow-up.", "support", "client_response", "text", det("Where do customer updates happen?", "What happens next?", [["sms", "SMS"], ["calls", "Calls"], ["email", "Email"], ["mixed", "Mixed"]], [["answer", "Answer"], ["status", "Status update"], ["followup", "Follow-up"], ["close", "Close"]])),
  wf("document_processing", "Forms and invoices", "Work orders, invoices, and service documentation.", "operations", "document_work", "documents", det("What paperwork comes in?", "What happens next?", [["work_order", "Work order"], ["invoice", "Invoice"], ["photos", "Photos"], ["mixed", "Mixed"]], [["review", "Review"], ["invoice", "Invoice"], ["archive", "Archive"], ["request_info", "Request info"]])),
];

const STAFFING_WORKFLOWS = [
  wf("job_intake", "Job intake", "Handle new hiring requests, qualify the role, and capture the hiring brief.", "sales", "lead_processing", "text", det("Where do new roles start?", "What happens next?", [["email", "Email"], ["calls", "Calls"], ["referrals", "Referrals"], ["crm", "CRM"]], [["qualify", "Qualify role"], ["brief", "Take hiring brief"], ["followup", "Follow up"], ["search", "Start search"]])),
  wf("candidate_screening", "Candidate screening", "Review inbound candidates, rank fit, and prepare a shortlist.", "operations", "document_work", "documents", det("What starts screening work?", "What happens next?", [["new_role", "New role"], ["inbound_candidates", "Inbound candidates"], ["database_search", "Database search"], ["mixed", "Mixed"]], [["review", "Review candidate"], ["shortlist", "Shortlist"], ["request_info", "Request more info"], ["route", "Route to recruiter"]])),
  wf("interview_coordination", "Interview coordination", "Coordinate interview slots, confirmations, and next-step handoffs.", "operations", "coordination", "mixed", det("What triggers coordination?", "What happens next?", [["shortlisted_candidate", "Shortlisted candidate"], ["client_request", "Client request"], ["candidate_reply", "Candidate reply"], ["mixed", "Mixed"]], [["schedule", "Schedule interview"], ["confirm", "Confirm interview"], ["reschedule", "Reschedule"], ["handoff", "Hand off to next stage"]])),
  wf("submission_followup", "Submission and follow-up", "Keep candidate submissions, client replies, and stalled roles moving.", "support", "client_response", "text", det("Who needs the follow-up?", "What happens next?", [["client", "Client"], ["candidate", "Candidate"], ["submitted_role", "Submitted role"], ["mixed", "Mixed"]], [["followup", "Follow up"], ["status", "Send status update"], ["meeting", "Book call"], ["close", "Close or archive"]])),
  wf("compliance_placement_docs", "Compliance and placement documents", "Collect contracts, ID docs, onboarding paperwork, and placement files.", "operations", "document_work", "documents", det("What documents usually arrive?", "What happens next?", [["contracts", "Contracts"], ["compliance_docs", "Compliance docs"], ["candidate_forms", "Candidate forms"], ["mixed", "Mixed"]], [["review", "Review documents"], ["request_info", "Request missing item"], ["route", "Route to reviewer"], ["archive", "Archive"]])),
  wf("placement_coordination", "Placement coordination", "Coordinate handoffs between recruiter, client, candidate, onboarding, and placement milestones.", "operations", "coordination", "mixed", det("What triggers placement coordination?", "What happens next?", [["accepted_candidate", "Accepted candidate"], ["offer_stage", "Offer stage"], ["start_date", "Start date"], ["mixed", "Mixed"]], [["handoff", "Hand off"], ["status", "Send status update"], ["schedule", "Schedule next step"], ["close", "Close placement"]])),
];

const TRAVEL_WORKFLOWS = [
  wf("booking_inquiry_intake", "Booking inquiry intake", "Handle new booking requests and first-step qualification.", "sales", "lead_processing", "text", det("Where do inquiries start?", "What happens next?", [["website", "Website"], ["calls", "Calls"], ["email", "Email"], ["agent", "Agent or partner"]], [["reply", "Reply"], ["qualify", "Qualify trip"], ["quote", "Route to itinerary"], ["followup", "Follow up"]])),
  wf("itinerary_quote_preparation", "Itinerary and quote preparation", "Build itineraries, package options, and commercial quotes.", "sales", "document_work", "documents", det("What starts itinerary work?", "What happens next?", [["new_request", "New request"], ["repeat_customer", "Repeat customer"], ["agent_request", "Agent request"], ["mixed", "Mixed"]], [["send_offer", "Send quote"], ["revise", "Revise itinerary"], ["followup", "Follow up"], ["book", "Move to booking"]])),
  wf("booking_confirmation", "Booking confirmation", "Confirm suppliers, collect traveler details, and lock the booking.", "operations", "coordination", "mixed", det("What starts booking confirmation?", "What happens next?", [["accepted_quote", "Accepted quote"], ["traveler_approval", "Traveler approval"], ["deposit_received", "Deposit received"], ["mixed", "Mixed"]], [["confirm", "Confirm booking"], ["request_info", "Request traveler details"], ["handoff", "Hand off to ops"], ["close", "Close without booking"]])),
  wf("changes_cancellations_support", "Changes, cancellations, and support", "Handle rebookings, changes, cancellations, and traveler questions.", "support", "client_response", "text", det("Where do support requests happen?", "What happens next?", [["email", "Email"], ["calls", "Calls"], ["chat", "Chat"], ["mixed", "Mixed"]], [["reply", "Reply"], ["change_booking", "Change booking"], ["cancel", "Process cancellation"], ["escalate", "Escalate case"]])),
  wf("supplier_coordination", "Supplier coordination", "Coordinate hotels, airlines, ground operators, and itinerary updates.", "operations", "coordination", "mixed", det("What triggers supplier coordination?", "What happens next?", [["new_booking", "New booking"], ["supplier_update", "Supplier update"], ["change_request", "Change request"], ["mixed", "Mixed"]], [["status", "Send status update"], ["handoff", "Hand off"], ["resolve", "Resolve issue"], ["close", "Close step"]])),
  wf("travel_documents", "Travel documents", "Prepare vouchers, confirmations, passenger documents, and travel packets.", "operations", "document_work", "documents", det("What documents come in?", "What happens next?", [["voucher", "Voucher"], ["passport", "Passenger docs"], ["supplier_confirm", "Supplier confirmation"], ["mixed", "Mixed"]], [["review", "Review"], ["send", "Send to traveler"], ["archive", "Archive"], ["request_info", "Request missing item"]])),
];

const MANUFACTURING_WORKFLOWS = [
  wf("inbound_leads", "RFQ intake", "Handle RFQs and inbound order opportunities.", "sales", "lead_processing", "text", det("Where do requests come from?", "What happens next?", [["email", "Email"], ["portal", "Portal"], ["sales_rep", "Sales rep"], ["mixed", "Mixed"]], [["qualify", "Qualify"], ["quote", "Prepare quote"], ["route", "Route"], ["followup", "Follow-up"]])),
  wf("proposal_workflow", "Quoting and order review", "Pricing, specs, and quote generation.", "sales", "document_work", "documents", det("What starts quote work?", "What happens next?", [["rfq", "RFQ"], ["repeat_order", "Repeat order"], ["engineering", "Engineering request"], ["mixed", "Mixed"]], [["review", "Review"], ["send_offer", "Send quote"], ["revise", "Revise"], ["confirm", "Confirm order"]])),
  wf("ops", "Production coordination", "Coordinate order handoff, planning, and status updates.", "operations", "coordination", "mixed", det("What triggers coordination?", "What happens next?", [["confirmed_order", "Confirmed order"], ["planning", "Planning"], ["supply_issue", "Supply issue"], ["mixed", "Mixed"]], [["schedule", "Schedule"], ["status", "Status update"], ["handoff", "Handoff"], ["close", "Close"]])),
  wf("document_processing", "Specs and paperwork", "Specs, compliance docs, and paperwork entry.", "operations", "document_work", "documents", det("What documents are handled?", "What happens next?", [["specs", "Specs"], ["purchase_orders", "Purchase orders"], ["compliance", "Compliance docs"], ["mixed", "Mixed"]], [["review", "Review"], ["data_entry", "Data entry"], ["request_info", "Request info"], ["archive", "Archive"]])),
  wf("support", "Order and customer updates", "Status questions, delivery updates, and issues.", "support", "client_response", "text", det("Where do updates happen?", "What happens next?", [["email", "Email"], ["calls", "Calls"], ["crm", "CRM"], ["mixed", "Mixed"]], [["answer", "Answer"], ["status", "Status update"], ["escalate", "Escalate"], ["close", "Close"]])),
];

const OTHER_WORKFLOWS = [
  wf("inbound_leads", "New request intake", "Handle new client, partner, or customer requests and move them to the right next step.", "sales", "lead_processing", "text", det("Where do new requests come from?", "What happens next?", MIXED_SOURCES, [["reply", "Reply"], ["qualify", "Qualify"], ["route", "Route"], ["followup", "Follow up"]])),
  wf("proposal_workflow", "Quote or offer preparation", "Prepare quotes, pricing, commercial offers, or response packages.", "sales", "document_work", "documents", det("What starts quote or offer work?", "What happens next?", MIXED_SOURCES, [["review", "Review"], ["send_offer", "Send offer"], ["revise", "Revise"], ["followup", "Follow up"]])),
  wf("support", "Updates and customer messages", "Handle routine updates, incoming questions, and follow-up communication.", "support", "client_response", "text", det("Where do messages usually happen?", "What happens next?", MIXED_SOURCES, [["answer", "Answer"], ["status", "Send status update"], ["handoff", "Hand off"], ["close", "Close case"]])),
  wf("ops", "Workflow coordination", "Move work across approvals, handoffs, and internal next-step coordination.", "operations", "coordination", "mixed", det("What triggers coordination work?", "What happens next?", MIXED_SOURCES, [["status", "Send status update"], ["handoff", "Hand off"], ["approval", "Get approval"], ["close", "Close step"]])),
  wf("document_processing", "Forms and document handling", "Review forms, attachments, and document-heavy admin work.", "operations", "document_work", "documents", det("What documents or forms come in?", "What happens next?", MIXED_SOURCES, [["review", "Review"], ["data_entry", "Enter data"], ["request_info", "Request missing item"], ["route", "Route"]])),
];

const INDUSTRY_WORKFLOWS = {
  "Professional Services": SERVICE_WORKFLOWS,
  "SaaS / Tech": SAAS_WORKFLOWS,
  Healthcare: HEALTHCARE_WORKFLOWS,
  "Finance / Banking": FINANCE_WORKFLOWS,
  "E-commerce": ECOM_WORKFLOWS,
  Logistics: LOGISTICS_WORKFLOWS,
  "Real Estate": REAL_ESTATE_WORKFLOWS,
  Legal: LEGAL_WORKFLOWS,
  Education: EDUCATION_WORKFLOWS,
  "Home Services": HOME_SERVICE_WORKFLOWS,
  Manufacturing: MANUFACTURING_WORKFLOWS,
  "Travel / Hospitality": TRAVEL_WORKFLOWS,
  "Recruiting / Staffing": STAFFING_WORKFLOWS,
  Insurance: INSURANCE_WORKFLOWS,
  Other: OTHER_WORKFLOWS,
};

// ─── Industry blueprints (revenue fields, friction, systems) ───────────────

const INDUSTRY_BLUEPRINTS = {
  Logistics: {
    revenue: { volume: "Loads / month", conversion: "Booked rate (%)", avg: "Profit / load ($)", intro: "Use one month." },
    friction: [
      { key: "response_time", label: "First reply time", kind: "select", options: RESPONSE_TIMES },
      { key: "booking_confirmation_time", label: "Booking confirm time", kind: "select", options: DELAY_BUCKETS },
      { key: "doc_processing_volume", label: "Manual docs / month", kind: "number" },
    ],
    workflows: LOGISTICS_WORKFLOWS,
    workloadLabels: {
      load_intake: { volume: "New loads / month", time: "Time per load", speed: "First reply time" },
      rate_quote: { volume: "Quotes / month", time: "Time per quote", speed: "Quote turnaround" },
      carrier_booking: { volume: "Carrier bookings / month", time: "Time per booking", speed: "Confirm time" },
      dispatch_execution: { volume: "Loads dispatched / month", time: "Time per dispatch", speed: "Response speed" },
      tracking_exception_handling: { volume: "Exceptions / month", time: "Time per case", speed: "Resolve time" },
      documentation_billing: { volume: "Billing packs / month", time: "Time per pack", speed: "Finish time" },
    },
    systemsByWorkflow: {
      load_intake: [["load_board", "Load board"], ["tms", "TMS"], ["email", "Email"], ["crm", "CRM"], ["spreadsheets", "Google Sheets"]],
      rate_quote: [["load_board", "Load board"], ["tms", "TMS"], ["email", "Email"], ["crm", "CRM"], ["spreadsheets", "Google Sheets"]],
      carrier_booking: [["tms", "TMS"], ["load_board", "Load board"], ["carrier_portal", "Carrier portal"], ["calls", "Call system"], ["spreadsheets", "Google Sheets"]],
      dispatch_execution: [["tms", "TMS"], ["load_board", "Load board"], ["carrier_portal", "Carrier portal"], ["calls", "Call system"], ["spreadsheets", "Google Sheets"]],
      tracking_exception_handling: [["tms", "TMS"], ["load_board", "Load board"], ["carrier_portal", "Carrier portal"], ["calls", "Call system"], ["spreadsheets", "Google Sheets"]],
      documentation_billing: [["tms", "TMS"], ["accounting", "Accounting system"], ["docs", "Docs"], ["email", "Email"], ["spreadsheets", "Google Sheets"]],
    },
  },
  "E-commerce": {
    revenue: { volume: "Cases / month", conversion: "Resolved rate (%)", avg: "Order value ($)", intro: "Use one month." },
    friction: [
      { key: "response_time", label: "First response time", kind: "select", options: RESPONSE_TIMES },
      { key: "order_exception_rate", label: "Exception share", kind: "select", options: ORDER_EXCEPTION_RATES },
      { key: "unanswered_leads", label: "No same-day action", kind: "select", options: UNANSWERED },
    ],
    workflows: ECOM_WORKFLOWS,
    workloadLabels: {
      presale_inquiries: { volume: "Presales / month", time: "Time per inquiry", speed: "First reply time" },
      order_status_support: { volume: "Support cases / month", time: "Time per case", speed: "First reply time" },
      returns_refunds: { volume: "Returns / month", time: "Time per case", speed: "Resolve time" },
      fulfillment_exceptions: { volume: "Exceptions / month", time: "Time per case", speed: "Next action time" },
      claims_return_documents: { volume: "Claim packs / month", time: "Time per pack", speed: "Review time" },
      order_ops_coordination: { volume: "Ops handoffs / month", time: "Time per handoff", speed: "Move time" },
    },
    systemsByWorkflow: {
      presale_inquiries: [["shopify", "Shopify"], ["marketplace", "Marketplace"], ["chat", "Live chat"], ["email", "Email"], ["helpdesk", "Helpdesk"]],
      order_status_support: [["helpdesk", "Helpdesk"], ["shopify", "Shopify"], ["marketplace", "Marketplace"], ["carrier_portal", "Carrier portal"], ["chat", "Chat"]],
      returns_refunds: [["returns_portal", "Returns portal"], ["shopify", "Shopify"], ["helpdesk", "Helpdesk"], ["payments", "Payment system"], ["marketplace", "Marketplace"]],
      fulfillment_exceptions: [["shopify", "Shopify"], ["wms", "WMS or 3PL portal"], ["carrier_portal", "Carrier portal"], ["helpdesk", "Helpdesk"], ["spreadsheets", "Google Sheets"]],
      claims_return_documents: [["returns_portal", "Returns portal"], ["docs", "Docs"], ["carrier_portal", "Carrier portal"], ["email", "Email"], ["spreadsheets", "Google Sheets"]],
      order_ops_coordination: [["shopify", "Shopify"], ["wms", "WMS or 3PL portal"], ["carrier_portal", "Carrier portal"], ["helpdesk", "Helpdesk"], ["spreadsheets", "Google Sheets"]],
    },
  },
  "Real Estate": {
    revenue: { volume: "Inquiries / month", conversion: "Close rate (%)", avg: "Commission ($)", intro: "Use one month." },
    friction: [
      { key: "response_time", label: "First reply time", kind: "select", options: RESPONSE_TIMES },
      { key: "followups_per_lead", label: "Follow-up touches", kind: "select", options: FOLLOW_UPS },
      { key: "unanswered_leads", label: "No next step", kind: "select", options: UNANSWERED },
    ],
    workflows: REAL_ESTATE_WORKFLOWS,
    workloadLabels: {
      lead_intake: { volume: "New leads / month", time: "Time per lead", speed: "First reply time" },
      showing_coordination: { volume: "Showings / month", time: "Time per showing", speed: "Confirm time" },
      offer_management: { volume: "Offers / month", time: "Time per offer", speed: "Offer turnaround" },
      transaction_coordination: { volume: "Transactions / month", time: "Time per step", speed: "Move time" },
      compliance_documents: { volume: "Document packs / month", time: "Time per pack", speed: "Pack time" },
      client_followup: { volume: "Client updates / month", time: "Time per update", speed: "Send time" },
    },
    systemsByWorkflow: {
      lead_intake: [["crm", "CRM"], ["portal", "Listing portal"], ["email", "Email"], ["calls", "Call system"], ["spreadsheets", "Google Sheets"]],
      showing_coordination: [["crm", "CRM"], ["calendar", "Calendar or scheduling"], ["portal", "Listing portal"], ["sms", "SMS or WhatsApp"], ["spreadsheets", "Google Sheets"]],
      offer_management: [["crm", "CRM"], ["docs", "Docs"], ["e_sign", "E-signature"], ["email", "Email"], ["comps_tool", "Comps or pricing tool"]],
      transaction_coordination: [["transaction_mgmt", "Transaction management"], ["crm", "CRM"], ["email", "Email"], ["e_sign", "E-signature"], ["spreadsheets", "Google Sheets"]],
      compliance_documents: [["transaction_mgmt", "Transaction management"], ["docs", "Docs"], ["e_sign", "E-signature"], ["portal", "Listing portal"], ["spreadsheets", "Google Sheets"]],
      client_followup: [["crm", "CRM"], ["email", "Email"], ["sms", "SMS or WhatsApp"], ["calls", "Call system"], ["calendar", "Calendar or scheduling"]],
    },
  },
  Legal: {
    revenue: { volume: "Matters / month", conversion: "Signed rate (%)", avg: "Matter revenue ($)", intro: "Use one month." },
    friction: [
      { key: "response_time", label: "First reply time", kind: "select", options: RESPONSE_TIMES },
      { key: "followups_per_lead", label: "Follow-up touches", kind: "select", options: FOLLOW_UPS },
      { key: "unanswered_leads", label: "No next step", kind: "select", options: UNANSWERED },
    ],
    workflows: LEGAL_WORKFLOWS,
    workloadLabels: {
      matter_intake: { volume: "New matters / month", time: "Time per matter", speed: "First reply time" },
      consultation_scheduling: { volume: "Consultations / month", time: "Time per action", speed: "Confirm time" },
      engagement_scoping: { volume: "Engagements / month", time: "Time per draft", speed: "Send time" },
      matter_documents: { volume: "Doc packs / month", time: "Time per pack", speed: "Review time" },
      client_updates: { volume: "Client updates / month", time: "Time per update", speed: "Send time" },
      matter_coordination: { volume: "Handoffs / month", time: "Time per handoff", speed: "Move time" },
    },
    systemsByWorkflow: {
      matter_intake: [["practice_mgmt", "Practice management"], ["crm", "CRM"], ["email", "Email"], ["calls", "Call system"], ["spreadsheets", "Google Sheets"]],
      consultation_scheduling: [["calendar", "Calendar"], ["practice_mgmt", "Practice management"], ["email", "Email"], ["calls", "Call system"], ["crm", "CRM"]],
      engagement_scoping: [["practice_mgmt", "Practice management"], ["docs", "Docs"], ["e_sign", "E-signature"], ["email", "Email"], ["crm", "CRM"]],
      matter_documents: [["docs", "Docs"], ["practice_mgmt", "Practice management"], ["e_sign", "E-signature"], ["email", "Email"], ["spreadsheets", "Google Sheets"]],
      client_updates: [["email", "Email"], ["calls", "Call system"], ["crm", "CRM"], ["practice_mgmt", "Practice management"], ["calendar", "Calendar"]],
      matter_coordination: [["practice_mgmt", "Practice management"], ["docs", "Docs"], ["email", "Email"], ["calendar", "Calendar"], ["spreadsheets", "Google Sheets"]],
    },
  },
  "Finance / Banking": {
    revenue: { volume: "Cases / month", conversion: "Funded rate (%)", avg: "Case revenue ($)", intro: "Use one month." },
    friction: [
      { key: "response_time", label: "First reply time", kind: "select", options: RESPONSE_TIMES },
      { key: "followups_per_lead", label: "Follow-up touches", kind: "select", options: FOLLOW_UPS },
      { key: "unanswered_leads", label: "No next step", kind: "select", options: UNANSWERED },
    ],
    workflows: FINANCE_WORKFLOWS,
    workloadLabels: {
      case_intake: { volume: "New cases / month", time: "Time per case", speed: "First reply time" },
      kyc_documents: { volume: "KYC packs / month", time: "Time per pack", speed: "Review time" },
      approval_review: { volume: "Approvals / month", time: "Time per step", speed: "Move time" },
      offer_packaging: { volume: "Offers / month", time: "Time per offer", speed: "Send time" },
      client_updates: { volume: "Client updates / month", time: "Time per update", speed: "Send time" },
      case_coordination: { volume: "Handoffs / month", time: "Time per handoff", speed: "Move time" },
    },
    systemsByWorkflow: {
      case_intake: [["crm", "CRM"], ["loan_system", "Loan or case system"], ["email", "Email"], ["calls", "Call system"], ["spreadsheets", "Google Sheets"]],
      kyc_documents: [["loan_system", "Loan or case system"], ["docs", "Docs"], ["crm", "CRM"], ["email", "Email"], ["database", "Database"]],
      approval_review: [["loan_system", "Loan or case system"], ["crm", "CRM"], ["docs", "Docs"], ["email", "Email"], ["spreadsheets", "Google Sheets"]],
      offer_packaging: [["loan_system", "Loan or case system"], ["crm", "CRM"], ["docs", "Docs"], ["e_sign", "E-signature"], ["email", "Email"]],
      client_updates: [["crm", "CRM"], ["email", "Email"], ["calls", "Call system"], ["loan_system", "Loan or case system"], ["sms", "SMS or WhatsApp"]],
      case_coordination: [["loan_system", "Loan or case system"], ["crm", "CRM"], ["docs", "Docs"], ["email", "Email"], ["spreadsheets", "Google Sheets"]],
    },
  },
  Insurance: {
    revenue: { volume: "Submissions / month", conversion: "Bound rate (%)", avg: "Policy revenue ($)", intro: "Use one month." },
    friction: [
      { key: "response_time", label: "First reply time", kind: "select", options: RESPONSE_TIMES },
      { key: "followups_per_lead", label: "Follow-up touches", kind: "select", options: FOLLOW_UPS },
      { key: "unanswered_leads", label: "No next step", kind: "select", options: UNANSWERED },
    ],
    workflows: INSURANCE_WORKFLOWS,
    systemsByWorkflow: {
      submission_intake: [["agency_mgmt", "Agency management"], ["crm", "CRM"], ["email", "Email"], ["portal", "Submission portal"], ["spreadsheets", "Google Sheets"]],
      underwriting_documents: [["agency_mgmt", "Agency management"], ["docs", "Docs"], ["email", "Email"], ["underwriting_portal", "Underwriting portal"], ["spreadsheets", "Google Sheets"]],
      quote_preparation: [["agency_mgmt", "Agency management"], ["rating_tool", "Rating tool"], ["docs", "Docs"], ["email", "Email"], ["crm", "CRM"]],
      binding_issuance: [["agency_mgmt", "Agency management"], ["carrier_portal", "Carrier portal"], ["crm", "CRM"], ["docs", "Docs"], ["email", "Email"]],
      renewal_followup: [["agency_mgmt", "Agency management"], ["crm", "CRM"], ["email", "Email"], ["calls", "Call system"], ["spreadsheets", "Google Sheets"]],
      broker_client_service: [["agency_mgmt", "Agency management"], ["crm", "CRM"], ["email", "Email"], ["calls", "Call system"], ["portal", "Service portal"]],
    },
  },
  Education: {
    revenue: { volume: "Inquiries / month", conversion: "Enroll rate (%)", avg: "Student value ($)", intro: "Use one month." },
    friction: [
      { key: "response_time", label: "First reply time", kind: "select", options: RESPONSE_TIMES },
      { key: "followups_per_lead", label: "Follow-up touches", kind: "select", options: FOLLOW_UPS },
      { key: "unanswered_leads", label: "No next step", kind: "select", options: UNANSWERED },
    ],
    workflows: EDUCATION_WORKFLOWS,
    systemsByWorkflow: {
      inquiry_intake: [["student_crm", "Student CRM"], ["email", "Email"], ["calls", "Call system"], ["website", "Website or portal"], ["spreadsheets", "Google Sheets"]],
      tour_interview_scheduling: [["student_crm", "Student CRM"], ["scheduling", "Scheduling"], ["calendar", "Calendar"], ["email", "Email"], ["calls", "Call system"]],
      application_completion_followup: [["student_crm", "Student CRM"], ["email", "Email"], ["whatsapp", "WhatsApp"], ["calls", "Call system"], ["spreadsheets", "Google Sheets"]],
      application_document_review: [["student_crm", "Student CRM"], ["docs", "Docs"], ["email", "Email"], ["portal", "Application portal"], ["spreadsheets", "Google Sheets"]],
      offer_enrollment_packaging: [["student_crm", "Student CRM"], ["docs", "Docs"], ["email", "Email"], ["e_sign", "E-signature"], ["portal", "Application portal"]],
      admissions_coordination: [["student_crm", "Student CRM"], ["docs", "Docs"], ["email", "Email"], ["calendar", "Calendar"], ["spreadsheets", "Google Sheets"]],
    },
  },
  "Recruiting / Staffing": {
    revenue: { volume: "Roles / month", conversion: "Placement rate (%)", avg: "Placement value ($)", intro: "Use one month." },
    friction: [
      { key: "response_time", label: "First reply time", kind: "select", options: RESPONSE_TIMES },
      { key: "followups_per_lead", label: "Follow-up touches", kind: "select", options: FOLLOW_UPS },
      { key: "unanswered_leads", label: "No next step", kind: "select", options: UNANSWERED },
    ],
    workflows: STAFFING_WORKFLOWS,
    systemsByWorkflow: {
      job_intake: [["ats", "ATS"], ["crm", "CRM"], ["email", "Email"], ["calls", "Call system"], ["spreadsheets", "Google Sheets"]],
      candidate_screening: [["ats", "ATS"], ["crm", "CRM"], ["docs", "Docs"], ["email", "Email"], ["spreadsheets", "Google Sheets"]],
      interview_coordination: [["ats", "ATS"], ["calendar", "Calendar"], ["email", "Email"], ["calls", "Call system"], ["crm", "CRM"]],
      submission_followup: [["ats", "ATS"], ["crm", "CRM"], ["email", "Email"], ["whatsapp", "WhatsApp"], ["calls", "Call system"]],
      compliance_placement_docs: [["ats", "ATS"], ["docs", "Docs"], ["e_sign", "E-signature"], ["email", "Email"], ["spreadsheets", "Google Sheets"]],
      placement_coordination: [["ats", "ATS"], ["crm", "CRM"], ["docs", "Docs"], ["email", "Email"], ["calendar", "Calendar"]],
    },
  },
  "Travel / Hospitality": {
    revenue: { volume: "Inquiries / month", conversion: "Booking rate (%)", avg: "Booking value ($)", intro: "Use one month." },
    friction: [
      { key: "response_time", label: "First reply time", kind: "select", options: RESPONSE_TIMES },
      { key: "followups_per_lead", label: "Follow-up touches", kind: "select", options: FOLLOW_UPS },
      { key: "unanswered_leads", label: "Not booked", kind: "select", options: UNANSWERED },
    ],
    workflows: TRAVEL_WORKFLOWS,
    systemsByWorkflow: {
      booking_inquiry_intake: [["booking_system", "Booking system"], ["crm", "CRM"], ["email", "Email"], ["calls", "Call system"], ["spreadsheets", "Google Sheets"]],
      itinerary_quote_preparation: [["booking_system", "Booking system"], ["crm", "CRM"], ["email", "Email"], ["docs", "Docs"], ["supplier_portal", "Supplier portal"]],
      booking_confirmation: [["booking_system", "Booking system"], ["supplier_portal", "Supplier portal"], ["email", "Email"], ["payments", "Payment system"], ["crm", "CRM"]],
      changes_cancellations_support: [["booking_system", "Booking system"], ["crm", "CRM"], ["email", "Email"], ["chat", "Chat"], ["calls", "Call system"]],
      supplier_coordination: [["booking_system", "Booking system"], ["supplier_portal", "Supplier portal"], ["email", "Email"], ["docs", "Docs"], ["spreadsheets", "Google Sheets"]],
      travel_documents: [["booking_system", "Booking system"], ["docs", "Docs"], ["email", "Email"], ["supplier_portal", "Supplier portal"], ["spreadsheets", "Google Sheets"]],
    },
  },
  Healthcare: {
    revenue: { volume: "Intakes / month", conversion: "Scheduled rate (%)", avg: "Patient value ($)", intro: "Use one month." },
    friction: [
      { key: "response_time", label: "First reply time", kind: "select", options: RESPONSE_TIMES },
      { key: "followups_per_lead", label: "Follow-up touches", kind: "select", options: FOLLOW_UPS },
      { key: "unanswered_leads", label: "No next step", kind: "select", options: UNANSWERED },
    ],
    workflows: HEALTHCARE_WORKFLOWS,
    systemsByWorkflow: {
      referral_intake: [["ehr", "EHR"], ["portal", "Patient portal"], ["fax_email", "Fax or email"], ["crm", "CRM"], ["spreadsheets", "Google Sheets"]],
      patient_scheduling: [["scheduling", "Scheduling"], ["ehr", "EHR"], ["calendar", "Calendar"], ["sms", "SMS or WhatsApp"], ["calls", "Call system"]],
      benefits_eligibility: [["ehr", "EHR"], ["payer_portal", "Payer portal"], ["docs", "Docs"], ["email", "Email"], ["spreadsheets", "Google Sheets"]],
      missing_information_followup: [["ehr", "EHR"], ["email", "Email"], ["sms", "SMS or WhatsApp"], ["calls", "Call system"], ["crm", "CRM"]],
      clinical_documents: [["ehr", "EHR"], ["docs", "Docs"], ["fax_email", "Fax or email"], ["spreadsheets", "Google Sheets"], ["portal", "Patient portal"]],
      care_coordination: [["ehr", "EHR"], ["scheduling", "Scheduling"], ["crm", "CRM"], ["email", "Email"], ["spreadsheets", "Google Sheets"]],
    },
  },
  Other: {
    revenue: { volume: "Requests / month", conversion: "Completion rate (%)", avg: "Outcome value ($)", intro: "Use one month." },
    friction: [
      { key: "response_time", label: "First reply time", kind: "select", options: RESPONSE_TIMES },
      { key: "followups_per_lead", label: "Follow-up touches", kind: "select", options: FOLLOW_UPS },
      { key: "unanswered_leads", label: "No next step", kind: "select", options: UNANSWERED },
    ],
    workflows: OTHER_WORKFLOWS,
    systemsByWorkflow: {
      inbound_leads: [["crm", "CRM"], ["email", "Email"], ["portal", "Portal"], ["calls", "Call system"], ["spreadsheets", "Google Sheets"]],
      proposal_workflow: [["crm", "CRM"], ["docs", "Docs"], ["email", "Email"], ["spreadsheets", "Google Sheets"], ["e_sign", "E-signature"]],
      support: [["helpdesk", "Helpdesk"], ["email", "Email"], ["chat", "Chat"], ["crm", "CRM"], ["spreadsheets", "Google Sheets"]],
      ops: [["crm", "CRM"], ["spreadsheets", "Google Sheets"], ["email", "Email"], ["notion", "Notion / Docs"], ["database", "Database"]],
      document_processing: [["docs", "Docs"], ["spreadsheets", "Google Sheets"], ["email", "Email"], ["crm", "CRM"], ["database", "Database"]],
    },
  },
};

// ─── Helper functions ──────────────────────────────────────────────────────

export function classifyArchetype(industry, businessModel, growthChannel) {
  if (businessModel === "marketplace") return "marketplace";
  if (industry === "E-commerce") return "ecommerce";
  if (industry === "Logistics") return "logistics_ops";
  if (growthChannel === "outbound") return "outbound_sales";
  return "b2b_inbound";
}

export function getRevenueFields(industry, archetype) {
  const blueprint = INDUSTRY_BLUEPRINTS[industry];
  if (blueprint) return blueprint.revenue;
  if (industry === "Professional Services") return { volume: "Inquiries / month", conversion: "Win rate (%)", avg: "Project value ($)", intro: "Use one month." };
  if (industry === "SaaS / Tech") return { volume: archetype === "outbound_sales" ? "Outbound ops / month" : "Inquiries / month", conversion: "Win rate (%)", avg: "Contract value ($)", intro: "Use one month." };
  if (archetype === "marketplace") return { volume: "Requests / month", conversion: "Completion rate (%)", avg: "Order value ($)", intro: "Use one month." };
  if (archetype === "outbound_sales") return { volume: "Outbound ops / month", conversion: "Win rate (%)", avg: "Deal value ($)", intro: "Use one month." };
  return { volume: "Opportunities / month", conversion: "Win rate (%)", avg: "Deal value ($)", intro: "Use one month." };
}

export function getFrictionFields(industry, archetype) {
  const blueprint = INDUSTRY_BLUEPRINTS[industry];
  if (blueprint) return blueprint.friction;
  if (archetype === "marketplace") return [
    { key: "response_time", label: "First reply time", kind: "select", options: RESPONSE_TIMES },
    { key: "unanswered_leads", label: "No action", kind: "select", options: UNANSWERED },
  ];
  if (archetype === "outbound_sales") return [
    { key: "followups_per_lead", label: "Follow-up touches", kind: "select", options: FOLLOW_UPS },
    { key: "unanswered_leads", label: "No reply", kind: "select", options: UNANSWERED },
  ];
  return [
    { key: "response_time", label: "First reply time", kind: "select", options: RESPONSE_TIMES },
    { key: "followups_per_lead", label: "Follow-up touches", kind: "select", options: FOLLOW_UPS },
    { key: "unanswered_leads", label: "No next step", kind: "select", options: UNANSWERED },
  ];
}

export function getWorkflows(industry, archetype) {
  const blueprint = INDUSTRY_BLUEPRINTS[industry];
  if (blueprint) return blueprint.workflows;
  if (archetype === "outbound_sales" && industry === "SaaS / Tech") return SAAS_WORKFLOWS;
  return INDUSTRY_WORKFLOWS[industry] || OTHER_WORKFLOWS;
}

export function getWorkloadLabels(industry, workflowId, archetype) {
  const blueprint = INDUSTRY_BLUEPRINTS[industry];
  if (blueprint?.workloadLabels?.[workflowId]) return blueprint.workloadLabels[workflowId];
  return { volume: "Items / month", time: "Time per item", speed: "Speed" };
}

export function getSystemsOptions(industry, workflowId) {
  const blueprint = INDUSTRY_BLUEPRINTS[industry];
  if (workflowId && blueprint?.systemsByWorkflow?.[workflowId]) return blueprint.systemsByWorkflow[workflowId];
  return [
    ["crm", "CRM or pipeline tool"],
    ["email", "Email"],
    ["spreadsheets", "Google Sheets"],
    ["docs", "Shared docs"],
    ["calls", "Call system"],
    ["helpdesk", "Helpdesk"],
    ["database", "Database"],
    ["portal", "Portal or form"],
  ];
}
