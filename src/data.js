
export const offers = [
  {name:'Geometry Review', slug:'geometry-review', verb:'Read the drawing', image:'geometry', alt:'Graphite molded housing with mounting bosses', title:'Find the features that could change the mold.', blurb:'Identify undercuts, finish callouts and missing requirements that could change the scope.', detail:'Tie tooling observations to the part model, drawing revision and the engineer who needs to confirm them.', action:'Inspect the example geometry', target:'/demo#geometry', stages:[['Bring the current revision into view.','Read the model and 2D drawing together. Keep missing material, finish or tolerances visible.'],['Check a feature in context.','Inspect the lateral undercut and its proposed release direction. The mold designer confirms the tooling approach.'],['Assign the missing detail.','Carry unanswered requirements into the comparison with a named reviewer.']]},
  {name:'Comparable Jobs', slug:'comparable-jobs', verb:'Find a match', image:'match', alt:'Two completed and incoming housing geometries aligned', title:'Find the completed job that belongs beside this quote.', blurb:'Compare tooling geometry, original estimates and actual costs from relevant completed work.', detail:'Use the shop’s own records to see why a completed job is relevant and where the new RFQ differs. Start the paid evaluation here.', action:'Compare the two jobs', target:'/demo#compare', stages:[['Start with a matched job.','Compare the matching envelope and mounting pattern on H-017 and J-1048.'],['Open the cost behind the match.','Check the estimate, booked tooling cost, and component-level reference for the side action.'],['Make the decision visible.','Accept a draft allowance, leave the finish open and export the reviewed example.']]},
  {name:'Quote Builder', slug:'quote-builder', verb:'Build the draft', image:'assembly', alt:'Exploded tooling assembly with lateral insert', title:'Build a quote draft your team can check line by line.', blurb:'Turn reviewed tooling assumptions into a worksheet with a source and owner for every adjustment.', detail:'Keep approved inputs and unresolved items visible from working estimate to toolmaker handoff.', action:'Review the example draft', target:'/demo#draft', stages:[['Start with reviewed inputs.','Bring accepted options and shop assumptions into the draft worksheet.'],['See what changed.','Inspect the prior actual, accepted side-action allowance and open finish on separate lines.'],['Hand off with a review record.','Show who reviewed each decision. The toolmaker controls quote release.']]},
  {name:'Quote Variance', slug:'quote-variance', verb:'Review actuals', image:'ledger', alt:'Machined steel sample beside a costing ledger', title:'See where the completed job departed from the estimate.', blurb:'Compare original assumptions with actual tooling and production costs for the next estimate.', detail:'Normalize booked costs across jobs, investigate meaningful differences and retain a reviewed explanation.', action:'See the evaluation scorecard', target:'/resources/evaluation-scorecard', stages:[['Align the ledger to the quote.','Normalize labor, components, machining and finishing. Read cycle time separately.'],['Review the difference.','Flag unmatched categories and assign anything that needs additional context.'],['Calibrate reference history.','Carry approved findings into future comparisons for the shop’s machines and methods.']]}
];
export const cases = [
  {id:'TS-017', part:'H-017 control housing', prior:'J-1048', state:'Review required', summary:'The mounting pattern and envelope match. H-017 adds a side action and a finer finish.', sources:[
    ['CAD-H017','Incoming geometry','Rev C','2026-11-17','Lateral undercut at the housing side feature.'],
    ['DRW-H017','Drawing notes 4 and 7','Rev C','2026-11-17','Side feature and finer finish in Zone A. Customer finish sample pending.'],
    ['DRW-J1048','Completed job drawing','Rev B','2026-08-07','Similar envelope and mounting pattern. Straight pull and standard shop polish.'],
    ['Q-J1048','Original tooling estimate','Rev 2','2026-08-12','489 027 Kč on the same normalized cost scope.'],
    ['CST-J1048','Normalized job-cost ledger','Close v1','2026-10-02','509 124 Kč booked actual tooling cost. 20 097 Kč above the estimate.'],
    ['RUN-J1048','Historical cycle time','Trial v1','2026-09-25','32 seconds per cycle. Historical context only.'],
    ['CST-J1092-S1','Side-action operation reference','Close v1','2026-09-18','53 592 Kč booked for one operation on a different mold.'],
    ['PENDING-FIN-H017','Finish follow-up','Pending','2026-11-24','Confirm the finish sample and obtain a supplier estimate. No amount available.']]},
  {id:'TS-023', part:'H-023 sensor cover', prior:'J-1031', state:'Evidence incomplete', summary:'The prior footprint is similar. Resin and tolerance are open, and actual tooling costs are missing.', sources:[
    ['DRW-H023','Incoming drawing','Rev A','2026-11-19','Resin is marked TBD. One tolerance requires clarification.'],
    ['DRW-J1031','Completed job drawing','Rev B','2026-07-22','Broadly similar footprint.'],
    ['Q-J1031','Historical quote','Rev 1','2026-07-28','The original estimate exists. The normalized actual tooling ledger is missing.'],
    ['PENDING-CST-J1031','Actual-cost follow-up','Pending','2026-11-24','Request the closed-job ledger and confirm the current requirements.']]}
];
export const costs=[['Design',75922,80388],['Mold base and components',113883,113883],['Machining and bench work',245630,250096],['Finish and tryout',53592,64757]];
export const money = value => new Intl.NumberFormat('cs-CZ',{style:'currency',currency:'CZK',maximumFractionDigits:0}).format(value);
export const useCases=[
  ['Independent toolmakers','Find a starting point for a new RFQ.','Compare a current drawing with a completed mold in the same part family. Start with the drawing and normalized job-cost ledger.','/demo#compare','shop-bench'],
  ['Contract injection molders','Give estimating and engineering the same evidence.','Review a side feature and a finer finish before carrying the scope into the worksheet.','/demo#review','assembly'],
  ['Estimating managers','Learn from the work already closed.','Compare a source-linked estimate with the shop’s current method, including outcomes and exceptions.','/resources/evaluation-scorecard','ledger'],
  ['CAD/CAM and quoting partners','Explore where the comparison fits.','Review potential drawing, quote and costing handoffs during discovery.','/contact?topic=partnership','match']
];
export const questions=[
  ['What if the drawing is incomplete?','Record the missing requirement, assign a reviewer, and keep it open during handoff.'],
  ['What records are needed for the pilot?','Representative drawings and revisions, historical quotes, cycle times and normalized actual job costs for one part family. Your data owner approves the access scope.'],
  ['Does the demo send a customer quote?','The demo saves a fictional working draft and exports a sample review record. The shop toolmaker retains quote-release authority.'],
  ['Can we keep our current worksheet or quoting system?','Yes. It defines the evaluation baseline. File compatibility, record handoffs and integrations are scoped during discovery.'],
  ['How much does the paid evaluation cost?','The fee is scoped for each shop. The proposed annual shop license is a 803 880 Kč price hypothesis with quote-volume tiers under evaluation.']
];
export const routes=['/news/redqueen-fund-investment','/','/platform',...offers.map(x=>'/platform/'+x.slug),'/use-cases','/demo','/demo/buyer-workspace','/pricing','/pilot','/resources/evaluation-scorecard','/resources/sources','/trust','/about','/contact','/sign-in','/privacy','/terms'];
export const sources=[
  ['Siemens NX Mold Connect','Siemens documents geometry review, design-for-manufacturability analysis, feature recognition and tooling costing for injection mold RFQs.','https://blogs.sw.siemens.com/designcenter/mold-making-rfq-software/'],
  ['Paperless Parts','The vendor documents historical-work import and describes similar geometry and feature search as an extended beta.','https://help.paperlessparts.com/s/article/similar-parts-search-beta'],
  ['Instituto Superior Técnico','An engineering paper describes similarity-based retrieval using archived drawings, engineering solutions, quotations and real costs.','https://web.tecnico.ulisboa.pt/alfredo.ferreira/publications/det06-MouldQuotation.pdf'],
  ['American Mold Builders Association','The U.S. industry association maintains a searchable directory of mold builders.','https://amba.org/industry-resources/directory/'],
  ['Protolabs','Side actions can release undercut features that would otherwise obstruct a straight pull.','https://www.protolabs.com/resources/design-tips/using-side-actions-in-molding-design/']
];
export const scorecard=[
  ['Estimate error','Compare absolute tooling-cost error against normalized booked actuals.'],
  ['Review time','Measure active time from opening the same RFQ to recording an estimate.'],
  ['Missed cost drivers','Count materially omitted assumptions, verified by the named tooling reviewer.'],
  ['Exceptions and harms','Record unsupported matches, suppressed open requirements, and severe underquoting.'],
  ['Readout','Record paired results, exclusions, implementation effort and the buyer’s proceed, revise or stop decision.']
];
