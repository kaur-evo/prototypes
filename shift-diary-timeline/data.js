/**
 * data.js — Mock shift diary database
 * Types: 'diary' | 'changeover' | 'operator-change'
 */

// ═══════════════════════════════════════
// USER MODEL
// ═══════════════════════════════════════
const USERS = {
  'fbf-user@evocon.com': {
    username: 'fbf-user@evocon.com',
    firstName: 'FBF',
    lastName: 'User',
    role: 'shift-view-user',
    operators: ['John Wheeler', 'Mary Thompson', 'Andrew Clark', 'Robert Jones', 'Thomas Lee'],
  },
  'karl.schmidt@evocon.com': {
    username: 'karl.schmidt@evocon.com',
    firstName: 'Karl',
    lastName: 'Schmidt',
    role: 'office-user',
  },
  'admin.master@evocon.com': {
    username: 'admin.master@evocon.com',
    firstName: 'Admin',
    lastName: 'Master',
    role: 'factory-admin',
  },
  'super.admin@evocon.com': {
    username: 'super.admin@evocon.com',
    firstName: 'Super',
    lastName: 'Admin',
    role: 'company-admin',
  },
};

// ═══════════════════════════════════════
// DIARY ENTRIES
// ═══════════════════════════════════════
const SHIFT_DIARY_DATA = [
  // ═══════════════════════════════════════
  // 30.07
  // ═══════════════════════════════════════
  { date: '2026-07-30', shift: 'Day', time: '06:00', type: 'operator-change', fromOperator: 'Robert Jones', toOperator: 'John Wheeler', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-30', shift: 'Day', time: '06:05', type: 'diary', text: 'Morning handover done. Night shift had zero issues — all 3 lines running smooth. Checked logbook, nothing flagged.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-30', shift: 'Day', time: '07:15', type: 'diary', text: 'Pre-heat started on Line 1.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-30', shift: 'Day', time: '08:00', type: 'diary', text: 'Line 1 up to temp. Batch 4405 started. Running at 94% speed to warm up rollers before going full capacity.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-30', shift: 'Day', time: '08:45', type: 'diary', text: 'QC check ok', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-30', shift: 'Day', time: '09:40', type: 'diary', text: 'Machine #3 belt replaced. Running smooth after calibration. QC samples taken for verification. Old belt was cracked on the inner edge — been making noise for 2 days. Ordered 2 spare belts from warehouse to have ready. Also noticed minor wear on the tensioner pulley, added it to next weeks maint schedule.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-30', shift: 'Day', time: '10:20', type: 'diary', text: 'CIP cycle started on tank 4', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-30', shift: 'Day', time: '11:00', type: 'changeover', fromProduct: 'Bottle 750ml', toProduct: 'Cans 0,33l', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-30', shift: 'Day', time: '11:15', type: 'diary', text: 'Changeover done, 15min.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-30', shift: 'Day', time: '12:23', type: 'diary', text: 'Line 2 speed reduced — overheating sensor T-204 reading 92°C vs normal 78°C. Maintenance notified.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-30', shift: 'Day', time: '12:35', type: 'diary', text: 'Shift handover: all lines operational. No pending issues from night. Line 2 speed reduced due to overheating sensor. Maintenance notified, ETA 30min.', author: 'Admin Master', authorType: 'user', username: 'admin.master@evocon.com' },
  { date: '2026-07-30', shift: 'Day', time: '12:50', type: 'diary', text: 'Lunch break rotation started', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-30', shift: 'Day', time: '13:30', type: 'diary', text: 'Line 2 back to normal. Sensor was dusty — cleaned and recalibrated.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-30', shift: 'Day', time: '14:00', type: 'diary', text: 'Forklift 3 battery barely holds charge. Maint request submitted.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-30', shift: 'Day', time: '15:45', type: 'diary', text: 'Batch 4405 at 3800 units', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-30', shift: 'Day', time: '17:30', type: 'diary', text: 'Batch done! 4405 = 5010 units total. QC passed. Palletized and staged for shipping. Warehouse confirmed pickup slot for tomorrow 7:00. Also cleaned the outfeed conveyor — there was buildup from the adhesive labels that was causing jams on smaller cans.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },

  // ═══════════════════════════════════════
  // 29.07
  // ═══════════════════════════════════════
  { date: '2026-07-29', shift: 'Day', time: '06:00', type: 'operator-change', fromOperator: 'Thomas Lee', toOperator: 'Andrew Clark', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Day', time: '06:05', type: 'diary', text: 'handover from night. compressor 2 still noisy, maint coming at 8', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Day', time: '06:50', type: 'diary', text: 'Weekly startup checks completed. All systems green. Batch 4402 preparation started.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Day', time: '07:30', type: 'diary', text: 'pre-heat line 1 started', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Day', time: '08:15', type: 'diary', text: 'Maintenance looked at compressor #2. Says bearing is worn but can run til friday. Part ordered.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Day', time: '08:30', type: 'diary', text: 'Batch 4402 started on Line 1. Target: 5000 units by end of day.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Day', time: '09:15', type: 'diary', text: 'First 100 off the line. QC spot check — good.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Day', time: '10:15', type: 'changeover', fromProduct: 'Cans 0,33l', toProduct: 'Bottle 500ml', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Day', time: '10:30', type: 'diary', text: 'changeover OK 15min. testrun fine', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Day', time: '11:00', type: 'diary', text: 'Label printer low on ribbon. Changed roll. Should last rest of bactch.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Day', time: '12:23', type: 'diary', text: 'All lines operational. Line 2 speed reduced due to overheating sensor. Maintenance notified. They said its the same issue as yesterday — sensor T-204 again. Going to replace the whole unit tomorrow.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Day', time: '13:00', type: 'diary', text: 'lunch break', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Day', time: '14:10', type: 'diary', text: 'Safety walk completed — no issues found. Fire extinguisher inspection logged. Updated the checklist on the wall.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Day', time: '15:00', type: 'diary', text: 'batch 4402 at 3500. on track', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Day', time: '16:30', type: 'diary', text: 'visitor from HQ touring the floor. paused line 2 briefly for safety. 10min lost.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Day', time: '17:45', type: 'diary', text: 'Day shift wrapping up. 4402 at 4200 units. Night crew to finish.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Night', time: '18:00', type: 'operator-change', fromOperator: 'Andrew Clark', toOperator: 'Thomas Lee', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Night', time: '18:05', type: 'diary', text: 'took over from day shift. batch 4402 needs ~800 more units', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Night', time: '18:30', type: 'diary', text: 'Shift handover: Line 1 at 3200/5000 units. On track for completion overnight. Actually its 4200 not 3200, John updated me.', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Night', time: '19:15', type: 'diary', text: 'running smooth', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Night', time: '20:30', type: 'diary', text: 'batch 4402 complete! 5015 units. QC to verify in morning', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Night', time: '21:00', type: 'diary', text: 'Started cleanup on line 1. Full CIP cycle scheduled.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Night', time: '21:45', type: 'diary', text: 'Compressor #2 making unusual noise again. Louder than earlier today. Logged for morning maintenance check. Maybe should have shut it down but production was done anyway.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-29', shift: 'Night', time: '23:00', type: 'diary', text: 'CIP done on line 1. all clean. night quiet.', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },

  // ═══════════════════════════════════════
  // 28.07
  // ═══════════════════════════════════════
  { date: '2026-07-28', shift: 'Day', time: '06:00', type: 'operator-change', fromOperator: 'Robert Jones', toOperator: 'John Wheeler', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Day', time: '06:10', type: 'diary', text: 'night was quiet per Roberts notes', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Day', time: '07:00', type: 'diary', text: 'Compressor #2 inspected — bearing wear detected. Replacement part ordered, ETA tomorrow. Running on compressor #1 only for now which limits capacity to ~85%.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Day', time: '07:45', type: 'diary', text: 'pre-heat done. line 1 ready', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Day', time: '08:15', type: 'diary', text: 'batch 4401 finishing up from yesteday night. about 200 units left', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Day', time: '09:00', type: 'diary', text: 'Batch 4401 completed. QC samples taken. Yield at 98.2% — above target.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Day', time: '09:30', type: 'diary', text: 'warehouse team picked up 4401 pallets. 8 pallets total.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Day', time: '10:00', type: 'changeover', fromProduct: 'Bottle 500ml', toProduct: 'Cans 0,33l', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Day', time: '10:20', type: 'diary', text: 'changeover took 20min. a bit slow, one of the filling heads was stuck. sorted it out.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Day', time: '11:00', type: 'diary', text: 'Running again. Speed at 85% due to single compressor.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Day', time: '12:30', type: 'diary', text: 'New operator training session for Line 3 controls. 3 trainees completed certification. Took about 2h total including written test.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Day', time: '13:15', type: 'diary', text: 'lunch', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Day', time: '14:00', type: 'diary', text: 'air filter on line 2 intake replaced. was getting clogged. should do this more often honestly', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Day', time: '15:30', type: 'diary', text: 'Production count: 2100 cans. Pace is slow but steady with one compressor.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Day', time: '17:00', type: 'diary', text: 'shift ending. 3400 cans done. night shift to continue', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Night', time: '18:00', type: 'operator-change', fromOperator: 'John Wheeler', toOperator: 'Thomas Lee', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Night', time: '18:10', type: 'diary', text: 'handover done. continuing can run on L1. single compressor, ~85% speed', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Night', time: '19:15', type: 'diary', text: 'Packaging area cleaned and reorganized for Tuesday batch. New labels printed for batch 4403 (tomorrow).', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Night', time: '20:00', type: 'diary', text: 'at 4000 cans now', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Night', time: '21:30', type: 'diary', text: 'line 1 had brief stop — can jam at the labeler. cleared in 3 min. no damaged product.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Night', time: '22:00', type: 'diary', text: '4800 done. will hit 5000 by 23:00 probably', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Night', time: '23:00', type: 'diary', text: 'Line 1 maintenance window — lubrication and belt tension check completed. Batch at 5050 so stopped production. Good run despite single compressor.', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-28', shift: 'Night', time: '23:45', type: 'diary', text: 'CIP started on tank used for cans. will run overnight', author: 'Robert Jones', username: 'fbf-user@evocon.com' },

  // ═══════════════════════════════════════
  // 27.07
  // ═══════════════════════════════════════
  { date: '2026-07-27', shift: 'Day', time: '06:00', type: 'operator-change', fromOperator: 'Thomas Lee', toOperator: 'John Wheeler', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Day', time: '06:10', type: 'diary', text: 'Monday. Weekend was quiet, no alarms triggered.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Day', time: '07:30', type: 'diary', text: 'Monday startup. All equipment powered on and calibrated. Production plan reviewed with team.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Day', time: '08:00', type: 'diary', text: 'Line 1 preheat started. Line 2 will stay idle today — scheduled for belt inspection', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Day', time: '09:00', type: 'diary', text: 'batch 4400 started. bottles 500ml. target 5000', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Day', time: '10:00', type: 'diary', text: 'New raw material batch #889 received and quality-inspected. Approved for use.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Day', time: '10:30', type: 'diary', text: 'Line 2 belt inspection done. 2 belts need replacing — ordered. Will do wednesday during night shift.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Day', time: '11:15', type: 'diary', text: '1200 bottles done. running good', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Day', time: '12:00', type: 'diary', text: 'lunch rotation', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Day', time: '13:00', type: 'diary', text: 'Team mtg: reviewed weekly targets. Need 20k units by friday. On track if no major stops.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Day', time: '13:45', type: 'changeover', fromProduct: 'Bottle 500ml', toProduct: 'Bottle 750ml', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Day', time: '14:00', type: 'diary', text: 'changeover to 750ml. Quick one — same bottle type just diffrent fill volume. 12 min.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Day', time: '15:00', type: 'diary', text: '2800 units total (mixed sizes). pace is fine', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Day', time: '16:00', type: 'diary', text: 'noticed compressor #2 making a slight rattle. not loud, just different from usual. keeping an eye on it', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Day', time: '17:30', type: 'diary', text: 'shift done. 3600 bottles. nigh shift to continue. mentioned compressor noise to Robert.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Night', time: '18:00', type: 'operator-change', fromOperator: 'John Wheeler', toOperator: 'Robert Jones', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Night', time: '18:10', type: 'diary', text: 'took over. john mentioned compressor noise, will monitor. line 1 continuing 750ml bottles', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Night', time: '20:00', type: 'diary', text: 'Quiet night. All systems nominal. Ran preventive diagnostics on Line 2 since its idle anyway.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Night', time: '21:00', type: 'diary', text: '4200 bottles', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Night', time: '22:30', type: 'diary', text: 'compressor #2 noise is deffintely louder now. Logged it in the maintenance system. Will flag for morning.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Night', time: '23:15', type: 'diary', text: 'Temperature variance detected in cooling loop B. Within tolerance — monitoring. Probably related to the comprssor issue.', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-27', shift: 'Night', time: '23:50', type: 'diary', text: '4900 bottles. will hit 5000 early morning. shutitng down for the night after that.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },

  // ═══════════════════════════════════════
  // 26.07 (Sunday — reduced crew)
  // ═══════════════════════════════════════
  { date: '2026-07-26', shift: 'Day', time: '07:00', type: 'operator-change', fromOperator: 'Robert Jones', toOperator: 'John Wheeler', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-26', shift: 'Day', time: '07:00', type: 'diary', text: 'Sunday skeleton crew. Line 1 only. Batch 4400 continuation from yesterday.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-26', shift: 'Day', time: '08:30', type: 'diary', text: 'line running. slow start, took 20min to get up to temp', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-26', shift: 'Day', time: '10:00', type: 'diary', text: 'good pace now. 800 units since morning', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-26', shift: 'Day', time: '11:30', type: 'diary', text: 'Batch 4400 completed. Total yield 97.8%. Packaging queued for Monday.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-26', shift: 'Day', time: '12:00', type: 'diary', text: 'cleanup done. going home early — sunday schedule', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-26', shift: 'Night', time: '19:00', type: 'operator-change', fromOperator: 'John Wheeler', toOperator: 'Robert Jones', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-26', shift: 'Night', time: '19:30', type: 'diary', text: 'Minimal activity. Equipment idle. Ran scheduled backup for SCADA system.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-26', shift: 'Night', time: '22:00', type: 'diary', text: 'security round done. all doors locked. HVAC on weekend mode', author: 'Robert Jones', username: 'fbf-user@evocon.com' },

  // ═══════════════════════════════════════
  // 25.07
  // ═══════════════════════════════════════
  { date: '2026-07-25', shift: 'Day', time: '06:00', type: 'operator-change', fromOperator: 'Thomas Lee', toOperator: 'Andrew Clark', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-25', shift: 'Day', time: '06:45', type: 'diary', text: 'Saturday shift. Batch 4400 started on Line 1. Reduced crew — 4 operators.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-25', shift: 'Day', time: '08:00', type: 'diary', text: 'running at 90%. keeping it conservative with reduced team', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-25', shift: 'Day', time: '09:20', type: 'changeover', fromProduct: 'Cans 0,5l', toProduct: 'Bottle 750ml', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-25', shift: 'Day', time: '09:35', type: 'diary', text: 'CO done. smooth', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-25', shift: 'Day', time: '11:00', type: 'diary', text: 'Line 2 shutdown for weekend maintenance. Conveyor belt inspection scheduled for monday.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-25', shift: 'Day', time: '12:30', type: 'diary', text: '1800 units. good pace for saturday', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-25', shift: 'Day', time: '14:30', type: 'diary', text: 'Raw material inventory check completed. Reorder placed for polymer caps — only 2 days stock left. Should arrive tuesday.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-25', shift: 'Day', time: '16:00', type: 'diary', text: '3200 units. line running well', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-25', shift: 'Night', time: '18:00', type: 'operator-change', fromOperator: 'Andrew Clark', toOperator: 'Thomas Lee', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-25', shift: 'Night', time: '18:00', type: 'diary', text: 'Night handover. Line 1 at 60% of batch 4400. Steady pace, no issues.', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-25', shift: 'Night', time: '19:30', type: 'diary', text: 'all good, continuing production', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-25', shift: 'Night', time: '22:10', type: 'diary', text: 'Humidity sensor on Line 1 drifting — recalibrated. Values stable after reset. Was reading 78% vs actual ~62%.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-25', shift: 'Night', time: '23:30', type: 'diary', text: '4100 units. on track for sunday finish', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },

  // ═══════════════════════════════════════
  // 24.07
  // ═══════════════════════════════════════
  { date: '2026-07-24', shift: 'Day', time: '06:00', type: 'operator-change', fromOperator: 'Robert Jones', toOperator: 'John Wheeler', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-24', shift: 'Day', time: '07:00', type: 'diary', text: 'Friday shift start. All equipment operational. Weekly cleaning schedule initiated.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-24', shift: 'Day', time: '08:00', type: 'diary', text: 'deep clean on line 3. wont be running today', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-24', shift: 'Day', time: '08:45', type: 'diary', text: 'Batch 4399 completed overnight. Final count: 5120 units. QC approved. Great run.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-24', shift: 'Day', time: '09:30', type: 'diary', text: 'started palletizing 4399', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-24', shift: 'Day', time: '10:30', type: 'changeover', fromProduct: 'Bottle 750ml', toProduct: 'Cans 0,5l', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-24', shift: 'Day', time: '10:50', type: 'diary', text: 'CO to cans. took a bit longer — 20min. had to swap out the seamer heads', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-24', shift: 'Day', time: '11:30', type: 'diary', text: 'first cans off the line. qc check passed', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-24', shift: 'Day', time: '13:00', type: 'diary', text: 'Forklift #2 battery replaced. Back in service after 45min downtime.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-24', shift: 'Day', time: '14:00', type: 'diary', text: 'weekly safety meeting. 30 min. all attended', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-24', shift: 'Day', time: '15:30', type: 'diary', text: '1800 cans done. line 1 running well at 95%', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-24', shift: 'Day', time: '17:00', type: 'diary', text: 'end of day shift. 2600 cans. night to continue', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-24', shift: 'Night', time: '18:00', type: 'operator-change', fromOperator: 'John Wheeler', toOperator: 'Robert Jones', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-24', shift: 'Night', time: '19:30', type: 'diary', text: 'Night shift — all lines running. Batch 4399B (cans) continuing on Line 1. Line 2 idle.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-24', shift: 'Night', time: '21:00', type: 'diary', text: '3800 cans. going well', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-24', shift: 'Night', time: '22:00', type: 'diary', text: 'line 3 deep clean finished. looks brand new honestly', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-24', shift: 'Night', time: '23:45', type: 'diary', text: 'Minor conveyor jam on Line 1. Cleared in 5 minutes. No product damage. One can got dented but thats it.', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },

  // ═══════════════════════════════════════
  // 23.07
  // ═══════════════════════════════════════
  { date: '2026-07-23', shift: 'Day', time: '06:00', type: 'operator-change', fromOperator: 'Thomas Lee', toOperator: 'Andrew Clark', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-23', shift: 'Day', time: '07:15', type: 'diary', text: 'Shift start. Batch 4398 wrapping up. Line 2 idle pending material delivery.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-23', shift: 'Day', time: '08:00', type: 'diary', text: '4398 done. 4980 units, close enough to target', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-23', shift: 'Day', time: '09:00', type: 'diary', text: 'Material delivery arrived. Polymer caps and labels — full restock. Finally.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-23', shift: 'Day', time: '09:30', type: 'diary', text: 'unloading delivery. 6 pallets of caps, 4 pallets labels, 2 pallets film', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-23', shift: 'Day', time: '10:30', type: 'diary', text: 'material stocked. warehouse organized', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-23', shift: 'Day', time: '11:30', type: 'diary', text: 'Batch 4399 started on Line 1. New product spec from R&D — adjusted fill levels by +2ml. Updated the PLC parameters accordingly.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-23', shift: 'Day', time: '12:00', type: 'diary', text: 'first 50 bottles checked. fill level correct per new spec', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-23', shift: 'Day', time: '13:30', type: 'diary', text: 'lunch', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-23', shift: 'Day', time: '14:30', type: 'diary', text: '1000 units. running well with new fill level', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-23', shift: 'Day', time: '16:00', type: 'diary', text: '2200 units done. good pace', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-23', shift: 'Night', time: '18:00', type: 'operator-change', fromOperator: 'Andrew Clark', toOperator: 'Thomas Lee', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-23', shift: 'Night', time: '18:15', type: 'diary', text: 'Handover: Line 1 running batch 4399. Line 2 set up and ready for tomorrow if needed.', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-23', shift: 'Night', time: '19:30', type: 'diary', text: '3000 bottles. keeping same pace', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-23', shift: 'Night', time: '21:00', type: 'changeover', fromProduct: 'Cans 0,33l', toProduct: 'Bottle 750ml', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-23', shift: 'Night', time: '21:15', type: 'diary', text: 'CO done on line 2 prep for tmrw. line 1 still running 4399.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-23', shift: 'Night', time: '23:00', type: 'diary', text: '4300 bottles. will finish overnight easy', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },

  // ═══════════════════════════════════════
  // 22.07
  // ═══════════════════════════════════════
  { date: '2026-07-22', shift: 'Day', time: '06:00', type: 'operator-change', fromOperator: 'Robert Jones', toOperator: 'John Wheeler', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-22', shift: 'Day', time: '07:00', type: 'diary', text: 'Tuesday shift. Batch 4397 completed overnight. OEE yesterday: 87.3%. Not bad.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-22', shift: 'Day', time: '08:00', type: 'diary', text: 'cleaning line 1 before next batch', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-22', shift: 'Day', time: '09:30', type: 'diary', text: 'Preventive maintenance on Line 3 motor. Bearings and seals replaced. Took 3 hours with the mechanic from Tallinn.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-22', shift: 'Day', time: '10:30', type: 'diary', text: 'Line 3 back online after motor maint. Test run OK.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-22', shift: 'Day', time: '12:00', type: 'diary', text: 'Lunch rotation updated. Team meeting at 13:00 — production targets reviewed.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-22', shift: 'Day', time: '13:30', type: 'diary', text: 'meeting done. targets confirmed: 5000/day this week. achievable if no majro stoppages', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-22', shift: 'Day', time: '15:00', type: 'diary', text: 'Batch 4398 started. Line 1 + Line 2 parallel run authorized.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-22', shift: 'Day', time: '16:30', type: 'diary', text: '800 units from dual line setup. working well', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-22', shift: 'Night', time: '18:00', type: 'operator-change', fromOperator: 'John Wheeler', toOperator: 'Robert Jones', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-22', shift: 'Night', time: '19:00', type: 'diary', text: 'Night handover. Both lines running smoothly. No pending issues.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-22', shift: 'Night', time: '20:30', type: 'diary', text: '2000 units total today', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-22', shift: 'Night', time: '22:30', type: 'diary', text: 'Power flicker at 22:15. UPS held. No production interruption. Checked all PLCs — no faults recorded.', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-22', shift: 'Night', time: '23:30', type: 'diary', text: '3500 units. pace slowed a bit on L2 — minor jam cleared', author: 'Robert Jones', username: 'fbf-user@evocon.com' },

  // ═══════════════════════════════════════
  // 21.07
  // ═══════════════════════════════════════
  { date: '2026-07-21', shift: 'Day', time: '06:00', type: 'operator-change', fromOperator: 'Thomas Lee', toOperator: 'Andrew Clark', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-21', shift: 'Day', time: '07:00', type: 'diary', text: 'Monday startup. Weekend maintenance report reviewed. All clear.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-21', shift: 'Day', time: '08:15', type: 'changeover', fromProduct: 'Bottle 500ml', toProduct: 'Cans 0,33l', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-21', shift: 'Day', time: '08:30', type: 'diary', text: 'CO done. 15 min. smooth', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-21', shift: 'Day', time: '10:00', type: 'diary', text: 'Batch 4396 started. Target: 4500 units. New shift schedule effective today — 6-18 instead of 7-19.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-21', shift: 'Day', time: '11:00', type: 'diary', text: '600 cans. early pace looking good', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-21', shift: 'Day', time: '13:30', type: 'diary', text: 'EHS audit passed with flying colors. Minor recommendation: improve aisle marking in warehouse section B. Will do next weekend.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-21', shift: 'Day', time: '14:30', type: 'diary', text: '2500 cans', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-21', shift: 'Day', time: '16:00', type: 'diary', text: '3200 cans. on track for night finish', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-21', shift: 'Night', time: '18:00', type: 'operator-change', fromOperator: 'Andrew Clark', toOperator: 'Thomas Lee', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-21', shift: 'Night', time: '18:45', type: 'diary', text: 'Night shift start. Batch 4396 at 72%. Expecting completion by 23:00.', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-21', shift: 'Night', time: '20:00', type: 'diary', text: '3900. getting close', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-21', shift: 'Night', time: '21:30', type: 'diary', text: '4300 cans', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-21', shift: 'Night', time: '23:10', type: 'diary', text: 'Batch 4396 completed. 4520 units. 0.4% above target. Line idled for the night.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-21', shift: 'Night', time: '23:45', type: 'diary', text: 'cleanup and CIP started', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },

  // ═══════════════════════════════════════
  // 20.07 (Sunday — minimal)
  // ═══════════════════════════════════════
  { date: '2026-07-20', shift: 'Day', time: '07:00', type: 'operator-change', fromOperator: 'Robert Jones', toOperator: 'John Wheeler', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-20', shift: 'Day', time: '07:30', type: 'diary', text: 'Sunday reduced crew. Equipment inspection and deep clean day.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-20', shift: 'Day', time: '10:00', type: 'diary', text: 'Line 3 filter bank replaced. Air quality readings now within spec. Was overdue by 2 weeks tbh.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-20', shift: 'Day', time: '12:00', type: 'diary', text: 'deep clean done. heading home', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-20', shift: 'Night', time: '19:00', type: 'operator-change', fromOperator: 'John Wheeler', toOperator: 'Robert Jones', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-20', shift: 'Night', time: '19:00', type: 'diary', text: 'Security round completed. All areas secured. HVAC running on weekend mode.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-20', shift: 'Night', time: '22:00', type: 'diary', text: 'quiet night. no alarms', author: 'Robert Jones', username: 'fbf-user@evocon.com' },

  // ═══════════════════════════════════════
  // 19.07
  // ═══════════════════════════════════════
  { date: '2026-07-19', shift: 'Day', time: '06:00', type: 'operator-change', fromOperator: 'Thomas Lee', toOperator: 'Andrew Clark', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-19', shift: 'Day', time: '07:00', type: 'diary', text: 'Saturday shift. Batch 4395 continuation. Line 1 only.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-19', shift: 'Day', time: '08:30', type: 'diary', text: '300 units done since midnight. slow night apparently', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-19', shift: 'Day', time: '09:45', type: 'changeover', fromProduct: 'Cans 0,5l', toProduct: 'Bottle 500ml', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-19', shift: 'Day', time: '10:00', type: 'diary', text: 'CO to bottles done', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-19', shift: 'Day', time: '12:00', type: 'diary', text: 'Batch 4395 completed. Yield 96.9%. Slightly below target — investigating. Might be the fill valve issue.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-19', shift: 'Day', time: '13:00', type: 'diary', text: 'found it — fill valve #4 was slightly off. about 1.5ml under per bottle. adjusted.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-19', shift: 'Day', time: '14:30', type: 'diary', text: 'test run after valve adjustment. fill levels spot on now', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-19', shift: 'Night', time: '18:00', type: 'operator-change', fromOperator: 'Andrew Clark', toOperator: 'Thomas Lee', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-19', shift: 'Night', time: '18:30', type: 'diary', text: 'Investigation result: fill valve #4 slightly miscalibrated. Already adjusted by day crew.', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-19', shift: 'Night', time: '22:00', type: 'diary', text: 'All lines idle. Weekend shutdown procedures completed. Everything locked down.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },

  // ═══════════════════════════════════════
  // 18.07
  // ═══════════════════════════════════════
  { date: '2026-07-18', shift: 'Day', time: '06:00', type: 'operator-change', fromOperator: 'Robert Jones', toOperator: 'John Wheeler', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-18', shift: 'Day', time: '07:00', type: 'diary', text: 'Friday shift. End-of-week push. Batch 4394 completed at 06:30 by night crew.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-18', shift: 'Day', time: '07:30', type: 'diary', text: 'cleanup and prep for 4395', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-18', shift: 'Day', time: '08:30', type: 'diary', text: 'Batch 4395 started. Rush order — priority lableing required. Customer wants it monday.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-18', shift: 'Day', time: '09:30', type: 'diary', text: 'running at max speed. 98% capacity', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-18', shift: 'Day', time: '11:15', type: 'diary', text: 'Visitor tour at 11:00. Production paused on Line 2 for 20 minutes for safety. Annoying but necessary.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-18', shift: 'Day', time: '12:00', type: 'diary', text: '2000 units. good pace despite the pause', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-18', shift: 'Day', time: '14:00', type: 'diary', text: 'QC check — all good. fill levels consistent since valve 4 recalibration earlier this week', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-18', shift: 'Day', time: '16:00', type: 'diary', text: '3500 units. pushing hard', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-18', shift: 'Night', time: '18:00', type: 'operator-change', fromOperator: 'John Wheeler', toOperator: 'Robert Jones', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-18', shift: 'Night', time: '19:00', type: 'diary', text: 'Night shift. Batch 4395 at 45%. Steady pace. Rush order — need to finish by morning.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-18', shift: 'Night', time: '21:00', type: 'diary', text: '4000 units', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-18', shift: 'Night', time: '23:30', type: 'diary', text: 'Label printer jam resolved. Lost ~100 labels. Reprinted from reserve stock. Need to order more ribbon.', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-18', shift: 'Night', time: '23:50', type: 'diary', text: '4700 units. will finish early morning', author: 'Robert Jones', username: 'fbf-user@evocon.com' },

  // ═══════════════════════════════════════
  // 17.07
  // ═══════════════════════════════════════
  { date: '2026-07-17', shift: 'Day', time: '06:00', type: 'operator-change', fromOperator: 'Thomas Lee', toOperator: 'Andrew Clark', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-17', shift: 'Day', time: '06:45', type: 'diary', text: 'Early start for batch 4393. High-priority order for export shipment to Germany.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-17', shift: 'Day', time: '08:00', type: 'diary', text: 'line 1 running. export batch needs special labeling — german language labels loaded', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-17', shift: 'Day', time: '09:00', type: 'changeover', fromProduct: 'Bottle 750ml', toProduct: 'Cans 0,5l', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-17', shift: 'Day', time: '09:20', type: 'diary', text: 'CO to cans done on line 2. line 1 still running export batch', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-17', shift: 'Day', time: '11:30', type: 'diary', text: 'Export batch 4393 completed and palletized. Waiting for logistics pickup at 14:00. Total: 3000 units.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-17', shift: 'Day', time: '12:00', type: 'diary', text: 'lunch break. line 2 cans continuing', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-17', shift: 'Day', time: '14:15', type: 'diary', text: 'Logistics truck arrived. 12 pallets loaded. Shipment confirmed. Paperwork signed by driver.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-17', shift: 'Day', time: '15:30', type: 'diary', text: 'line 2 cans: 1200 done. domestic batch 4394', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-17', shift: 'Night', time: '18:00', type: 'operator-change', fromOperator: 'Andrew Clark', toOperator: 'Thomas Lee', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-17', shift: 'Night', time: '18:30', type: 'diary', text: 'Night shift. Batch 4394 started. Regular domestic order.', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-17', shift: 'Night', time: '20:00', type: 'diary', text: '2000 cans total for 4394', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-17', shift: 'Night', time: '21:00', type: 'diary', text: 'Water pressure drop detected. Utility team notified. Using buffer tank for now. They think its a valve issue in the main supply.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-17', shift: 'Night', time: '22:30', type: 'diary', text: 'water pressure back to normal. was indeed a valve — utility fixed it remotely', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-17', shift: 'Night', time: '23:30', type: 'diary', text: '3200 cans. steady night', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },

  // ═══════════════════════════════════════
  // 16.07
  // ═══════════════════════════════════════
  { date: '2026-07-16', shift: 'Day', time: '06:00', type: 'operator-change', fromOperator: 'Robert Jones', toOperator: 'John Wheeler', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-16', shift: 'Day', time: '07:00', type: 'diary', text: 'Wednesday shift start. Batch 4392 wrapping up from last night.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-16', shift: 'Day', time: '08:00', type: 'diary', text: '4800 bottles. almost done', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-16', shift: 'Day', time: '09:30', type: 'diary', text: 'Batch 4392 done. 5200 units. New record for Line 1 throughput!! The new belt we installed last week is defintely making a difference.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-16', shift: 'Day', time: '10:00', type: 'diary', text: 'QC all passed. excellent batch', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-16', shift: 'Day', time: '12:00', type: 'diary', text: 'Team celebration for throughput record. Pizza provided by management. Good morale boost.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-16', shift: 'Day', time: '13:30', type: 'diary', text: 'afternoon: prepping for export batch tomorrow. german labels checked and loaded', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-16', shift: 'Day', time: '15:00', type: 'diary', text: 'Line 1 CIP. Standard cycle.', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-16', shift: 'Night', time: '18:00', type: 'operator-change', fromOperator: 'John Wheeler', toOperator: 'Robert Jones', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-16', shift: 'Night', time: '19:45', type: 'diary', text: 'Night shift started. Pre-staging materials for tomorrow export batch. Line idle — maintenance window.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-16', shift: 'Night', time: '22:00', type: 'diary', text: 'belt tensoin check on line 1. all good.', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-16', shift: 'Night', time: '23:30', type: 'diary', text: 'materials staged for morning. quiet night', author: 'Robert Jones', username: 'fbf-user@evocon.com' },

  // ═══════════════════════════════════════
  // 15.07
  // ═══════════════════════════════════════
  { date: '2026-07-15', shift: 'Day', time: '06:00', type: 'operator-change', fromOperator: 'Thomas Lee', toOperator: 'Andrew Clark', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-15', shift: 'Day', time: '07:15', type: 'diary', text: 'Tuesday shift. New month targets shared by management. Focus on OEE improvement — target 90%+ this month.', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-15', shift: 'Day', time: '08:30', type: 'diary', text: 'batch 4391 running from last night. at 4200 units', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-15', shift: 'Day', time: '10:00', type: 'changeover', fromProduct: 'Cans 0,33l', toProduct: 'Bottle 750ml', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-15', shift: 'Day', time: '10:15', type: 'diary', text: 'CO done. switching to bottles for the week', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-15', shift: 'Day', time: '11:00', type: 'diary', text: 'batch 4391 done at 10:45. total 4980 units. close to target', author: 'Andrew Clark', username: 'fbf-user@evocon.com' },
  { date: '2026-07-15', shift: 'Day', time: '13:00', type: 'diary', text: 'Batch 4392 started. Solid run planned — zero downtime target. Lets see if we can beat the record.', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-15', shift: 'Day', time: '14:30', type: 'diary', text: '800 bottles. running great', author: 'John Wheeler', username: 'fbf-user@evocon.com' },
  { date: '2026-07-15', shift: 'Day', time: '16:00', type: 'diary', text: '1600 bottles. OEE tracking at 91.2% for today. nice', author: 'Mary Thompson', username: 'fbf-user@evocon.com' },
  { date: '2026-07-15', shift: 'Night', time: '18:00', type: 'operator-change', fromOperator: 'Andrew Clark', toOperator: 'Thomas Lee', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-15', shift: 'Night', time: '18:00', type: 'diary', text: 'Batch 4392 continuing. Target: 5000 units total. At 2200 now.', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
  { date: '2026-07-15', shift: 'Night', time: '20:00', type: 'diary', text: '3000. smooth sailing', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-15', shift: 'Night', time: '22:30', type: 'diary', text: 'Line 1 running at 105% nominal speed. Monitoring vibration levels closely. New belt handling it well.', author: 'Robert Jones', username: 'fbf-user@evocon.com' },
  { date: '2026-07-15', shift: 'Night', time: '23:30', type: 'diary', text: '4200 bottles. will hit 5000 before morning easy. might even push for the record', author: 'Thomas Lee', username: 'fbf-user@evocon.com' },
];
