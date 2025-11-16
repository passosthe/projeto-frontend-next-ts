'use client';
import {useState} from 'react';

interface UserInput {
  weight: number | null; //Tipado como número, mas pode ser nulo(inicialmento)
  height: number | null;
}

export default function Home() {
  // Estado para os inputs do usuário, usando a interface tipada
  const [input, setInput] = useState<UserInput>({ weight:null, height:null });

  // Estado para o resultado do IMC e a classificação
  const [imc, setImc] = useState<number | null>(null);
  const [classification, setclassification] = useState<string>('');

  // Estado para mensagens de erro
  const [error, setError] = useState<string>('');

  // Função para atualizar o estado do input de forma segura
  const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
    // e: React.ChangeEvent<HTMLInputElement> -> tipagem obrigatória do TypeScript para eventos de input
    const { name, value } = e.target;
    // O valor do input (string) deve ser convertido para número (ou null se for vazio )
    const numericValue = value === '' ? null : parseFloat(value);

    setInput(prevInput => ({
      ...prevInput,
      [name]: numericValue,
    }));
    // Limpa o erro e o resultado ao começar a digitar novamente
    setError('');
    setImc(null);
    setclassification('');
  };

  const handleCalculate = () => {
    // Verificação de erro(tipagem e validadção)
    if (input.weight === null || input.height === null || input.weight <= 0 || input.height <= 0) {
      setError('Por favor, insira valores válidos (maiores que zero) para peso e altura.');
      setImc(null);
      setclassification('');
      return;
    }

    // O typescript garante que weight e height são números aqui
    const weight = input.weight;
    const height = input.height;

    // Cálculo do IMC: Peso / Altura²
    const imcResult = weight / (height * height)

    // Atualização dos estados com os resultados
    setImc(imcResult);
    setclassification(classifyImc(imcResult));
    setError('');
  };
    
  
  return(
    <main>
     <h1>
      Calculadora de IMC
    </h1>  
      {/*Formulário de Imput*/}
      <div>
        <div>
          <label htmlFor="weight">
            Peso (Kg)
          </label>
          <input 
            id ='weight'
            type="number"
            name='weight'
            value={input.weight ?? ''} //Exibe vazio se for null
            onChange={handleChange} 
            placeholder='Ex: 70'
          />
        </div>

        <div>
          <label htmlFor="height">
            Altura (m)
          </label>
          <input 
            id='height'
            type="number"
            name='height'
            value={input.height ?? ''} 
            onChange={handleChange}
            placeholder='Ex: 1.75'
          />
        </div>

        <button
          type='button'
          onClick = {handleCalculate}
        >
            Calcular IMC
        </button>
      </div>

    {/* Mensagem de erro */}
    {error && (
      <p>{error}</p>
    )}

    {/* Área ddo resultado */}
    {imc !== null && classification && (
      <div>
        <p> Seu IMC é: {imc.toFixed(2)}</p>
        <p>Classifficação: <span>{classification}</span></p>
      </div>
    )}
    </main>

  )
}

// Função que classifica o resultado do IMC (lógica pura)
const classifyImc = (value: number): string => {
  if (value < 18.5) return 'Abaixo do peso';
  if (value >= 18.5 && value < 24.9) return 'Peso normal';
  if (value >= 25 && value < 29.9) return 'Sobrepeso';
  if (value >= 30) return 'Obesidade';
  return 'Valor Inválido'; 
}
          



          
        

