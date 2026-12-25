// Skill format: 'Name|demand (1-10)|weeks|project|extra,keywords'  (sample values)
const make = (line) => {
  const [name, weight, weeks, task, extra = ''] = line.split('|')
  return { name, weight: +weight, weeks: +weeks, task, words: [name.toLowerCase(), ...extra.split(',').filter(Boolean)] }
}
const career = (...lines) => lines.map(make)

const git = 'Git|9|1|Push a project with clear commits|github'
const sql = 'SQL|8|3|Design a library database|mysql'
const python = 'Python|9|4|Clean a messy CSV file|pandas'
const excel = 'Excel|9|2|Build a monthly budget sheet|spreadsheet'
const comms = 'Communication|8|3|Record and improve a 3 minute pitch'
const autocad = 'AutoCAD|9|3|Draft a detailed 2D drawing'

export const degrees = {
  'BTech CSE / IT': {
    'Backend developer': career(git, sql, 'REST APIs|9|3|Build a to-do API|api', 'Docker|7|2|Containerise your API', 'Cloud|7|3|Deploy your API online|aws,azure'),
    'Frontend developer': career(git, 'HTML and CSS|8|2|Build a portfolio site|html,css', 'JavaScript|10|4|Make a quiz app', 'React|9|4|Build a notes app'),
    'AI/ML engineer': career(git, python, 'Statistics|7|3|Analyse a survey', 'Machine learning|9|5|Train a price predictor'),
    'Cyber security analyst': career('Linux|8|2|Write a backup script', 'Networking|8|3|Map your home network', 'Web security|9|4|Fix flaws in a practice app|owasp'),
  },
  'BTech ECE / Electrical': {
    'Embedded engineer': career('C programming|9|4|Write a menu driven program|embedded c', 'Arduino|7|2|Build a temperature alarm', 'Microcontrollers|9|4|Control a motor with a sensor|stm32', git),
    'VLSI engineer': career('Digital electronics|9|3|Design a 4-bit adder', 'Verilog|10|4|Simulate a traffic light controller|vhdl', 'MATLAB|6|2|Filter a noisy signal'),
  },
  'BTech Mechanical': {
    'Design engineer': career(autocad, 'SolidWorks|9|4|Model a gear assembly|catia', 'Ansys|7|4|Run a stress test on a bracket|fea'),
    'Production engineer': career(excel, 'Lean manufacturing|8|3|Map waste in a simple process|six sigma', 'CNC|8|4|Write a part program'),
  },
  'BTech Civil': {
    'Site engineer': career(autocad, 'Estimation|9|3|Prepare a bill of quantities for a room|boq', 'Surveying|8|3|Survey and plot a small area', excel),
    'Structural engineer': career(autocad, 'STAAD Pro|9|5|Analyse a two storey frame|staad', 'Revit|7|4|Make a building model|bim'),
  },
  'BCA / MCA': {
    'Web developer': career(git, sql, 'HTML and CSS|8|2|Build a shop website|html,css', 'JavaScript|10|4|Add a shopping cart'),
    'Software tester': career(sql, 'Testing|9|2|Write test cases for a login page', 'Selenium|9|4|Automate a login test|automation'),
  },
  'BBA / MBA': {
    'Digital marketer': career(comms, 'SEO|9|3|Improve a blog for search', 'Social media|8|3|Run a 2 week content plan', 'Google Analytics|7|2|Report on website traffic'),
    'HR executive': career(comms, excel, 'Recruitment|9|3|Write a job post and screening sheet|hiring'),
    'Business analyst': career(excel, sql, 'Power BI|8|3|Build a sales dashboard|tableau', comms),
  },
  'BCom': {
    'Accountant': career(excel, 'Tally|9|3|Record a month of transactions', 'GST|9|3|Prepare a sample GST return', 'Accounting|10|4|Make a balance sheet'),
    'Financial analyst': career(excel, 'Financial modelling|9|5|Forecast a company income statement', 'Valuation|8|4|Value a listed company'),
  },
  'BA': {
    'Content writer': career(comms, 'Writing|10|3|Publish three articles|content writing', 'SEO|8|3|Improve a blog for search', 'Editing|7|2|Edit a long article|proofreading'),
    'Social worker': career(comms, 'Field research|8|3|Interview ten local people', 'Report writing|8|2|Write a community report'),
  },
  'BSc': {
    'Data analyst': career(excel, sql, python, 'Statistics|9|3|Analyse a survey'),
    'Lab technician': career('Lab safety|9|1|Make a lab safety checklist', 'Lab techniques|10|5|Document five experiments|titration', excel),
  },
  'BDes': {
    'UI/UX designer': career('Figma|10|3|Design a food ordering app', 'User research|8|2|Interview five users', 'Prototyping|8|2|Make a clickable prototype|wireframe'),
    'Graphic designer': career('Photoshop|9|3|Design three posters', 'Illustrator|9|3|Create a brand logo set', 'Typography|7|2|Lay out a magazine page'),
  },
}
export const levels = ['Not yet', 'Learning', 'Used in a project']
export const subjects = [['Docker', 17], ['Cloud computing', 12], ['API design', 9]]