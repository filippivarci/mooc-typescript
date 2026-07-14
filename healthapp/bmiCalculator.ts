interface BmiInputvalues {
  height: number,
  weight: number
}

interface BmiRange {
  name: string;
  min: number;
  max: number;
}

const BMI_RANGES: BmiRange[] = [
  {
    name: "Underweight (Severe thinness)",
    min: 0,
    max: 16.0,
  },
  {
    name: "Underweight (Moderate thinness)",
    min: 16.0,
    max: 17.0,
  },
  {
    name: "Underweight (Mild thinness)",
    min: 17.0,
    max: 18.5,
  },
  {
    name: "Normal range",
    min: 18.5,
    max: 25.0,
  },
  {
    name: "Overweight (Pre-obese)",
    min: 25.0,
    max: 30.0,
  },
  {
    name: "Obese (Class I)",
    min: 30.0,
    max: 35.0,
  },
  {
    name: "Obese (Class II)",
    min: 35.0,
    max: 40.0,
  },
  {
    name: "Obese (Class III)",
    min: 40.0,
    max: Infinity,
  }
];

const parseArguments = (args: string[]): BmiInputvalues => {
  if (args.length < 4) throw new Error('Not enough arguments');
  if (args.length > 4) throw new Error('Too many arguments');

  if (!isNaN(Number(args[2])) && !isNaN(Number(args[3]))) {
    return {
      height: Number(args[2]),
      weight: Number(args[3])
    }
  } else {
    throw new Error('Provided values were not numbers!');
  }
}

const calculateBmi = (height: number, weight: number): string => {
  
  const heightInM = height/100;
  const bmi = weight / (heightInM*heightInM);

  for (let i = 0; i < BMI_RANGES.length; i++) {
    if ( bmi >= BMI_RANGES[i].min && bmi < BMI_RANGES[i].max){
      return BMI_RANGES[i].name;
    }    
  }

  return `${bmi} not found in BMI Ranges`;

  // alternatively:
  // const range = BMI_RANGES.find(r => bmi >= r.min && bmi < r.max);
  // return range ? range.name : `${bmi} not found in BMI Ranges`;
  
}

try {
  const { height, weight } = parseArguments(process.argv);
  console.log(calculateBmi(height, weight));
} catch (error: unknown) {
  let errorMessage = 'Something bad happened.'
  if (error instanceof Error) {
    errorMessage += ' Error: ' + error.message;
  }
  console.log(errorMessage);
}