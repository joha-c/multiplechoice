import React, { useState } from 'react';

const questionsData = [
    {
        question: 'El Tribunal de Cuentas es:',
        options: [
            { text: 'Un órgano del Poder Ejecutivo.', isCorrect: false },
            { text: 'El órgano de control externo del sector público provincial y municipal.', isCorrect: true },
            { text: 'Una dependencia de la Contaduría General.', isCorrect: false },
            { text: 'Un ente descentralizado.', isCorrect: false },
        ],
    },
    {
        question: '¿Dónde ejerce jurisdicción el Tribunal?',
        options: [
            { text: 'Solo en la Capital.', isCorrect: false },
            { text: 'En toda la provincia, y fuera de ella si existen dependencias estatales.', isCorrect: true },
            { text: 'Únicamente en los municipios.', isCorrect: false },
            { text: 'En las provincias del NEA.', isCorrect: false },
        ],
    },
    {
        question: 'La sede del Tribunal está en:',
        options: [
            { text: 'La Legislatura.', isCorrect: false },
            { text: 'La Capital de la Provincia.', isCorrect: true },
            { text: 'La Casa de Gobierno.', isCorrect: false },
            { text: 'La Contaduría.', isCorrect: false },
        ],
    },
    {
        question: 'Las “haciendas paraestatales” son:',
        options: [
            { text: 'Empresas privadas comunes.', isCorrect: false },
            { text: 'Entidades privadas con participación, subsidios o concesiones del Estado.', isCorrect: true },
            { text: 'Solo sociedades anónimas estatales.', isCorrect: false },
            { text: 'Organismos internacionales.', isCorrect: false },
        ],
    },
    {
        question: 'Una potestad general del Tribunal es:',
        options: [
            { text: 'Dictar leyes.', isCorrect: false },
            { text: 'Ejercer control externo legal, presupuestario, económico y de gestión.', isCorrect: true },
            { text: 'Convocar a elecciones.', isCorrect: false },
            { text: 'Recaudar impuestos.', isCorrect: false },
        ],
    },
    {
        question: '¿Cuántos miembros integran el Tribunal?',
        options: [
            { text: '3.', isCorrect: false },
            { text: '4.', isCorrect: false },
            { text: '5 (2 abogados y 3 contadores).', isCorrect: true },
            { text: '7.', isCorrect: false },
        ],
    },
    {
        question: 'Edad mínima para ser miembro:',
        options: [
            { text: '25.', isCorrect: false },
            { text: '28.', isCorrect: false },
            { text: '30.', isCorrect: true },
            { text: '35.', isCorrect: false },
        ],
    },
    {
        question: 'Antigüedad profesional mínima exigida:',
        options: [
            { text: '5 años.', isCorrect: false },
            { text: '8 años.', isCorrect: false },
            { text: '10 años.', isCorrect: true },
            { text: '15 años.', isCorrect: false },
        ],
    },
    {
        question: 'Inhabilitados para ser miembros:',
        options: [
            { text: 'Condenados por delitos.', isCorrect: true },
            { text: 'Funcionarios municipales.', isCorrect: false },
            { text: 'Diputados.', isCorrect: false },
            { text: 'Jueces provinciales.', isCorrect: false },
        ],
    },
    {
        question: 'Excepción a la incompatibilidad de cargos:',
        options: [
            { text: 'Ser intendente.', isCorrect: false },
            { text: 'Ejercer docencia universitaria.', isCorrect: true },
            { text: 'Tener empresa privada.', isCorrect: false },
            { text: 'Ser legislador.', isCorrect: false },
        ],
    },
    {
        question: 'Los miembros deben excusarse y pueden ser recusados por:',
        options: [
            { text: 'Orden del Ejecutivo.', isCorrect: false },
            { text: 'Causales previstas para magistrados judiciales.', isCorrect: true },
            { text: 'Decisión política.', isCorrect: false },
            { text: 'Denuncia periodística.', isCorrect: false },
        ],
    },
    {
        question: 'La recusación sin causa en el Tribunal:',
        options: [
            { text: 'Es válida.', isCorrect: false },
            { text: 'No procede.', isCorrect: true },
            { text: 'Debe autorizarla el Presidente.', isCorrect: false },
            { text: 'Requiere sentencia judicial.', isCorrect: false },
        ],
    },
    {
        question: 'La decisión sobre recusación es:',
        options: [
            { text: 'Apelable.', isCorrect: false },
            { text: 'Inapelable.', isCorrect: true },
            { text: 'Del Poder Ejecutivo.', isCorrect: false },
            { text: 'De la Legislatura.', isCorrect: false },
        ],
    },
    {
        question: '¿Quién reemplaza al Presidente en ausencia transitoria?',
        options: [
            { text: 'El Secretario.', isCorrect: false },
            { text: 'El Vocal que deba ejercer la Presidencia siguiente.', isCorrect: true },
            { text: 'El Gobernador.', isCorrect: false },
            { text: 'La Legislatura.', isCorrect: false },
        ],
    },
    {
        question: 'En caso de acefalía total, ¿quién queda a cargo?',
        options: [
            { text: 'Un Vocal suplente.', isCorrect: false },
            { text: 'El Secretario, quien debe avisar al Legislativo en 24 h.', isCorrect: true },
            { text: 'El Presidente de la Cámara.', isCorrect: false },
            { text: 'Un juez civil.', isCorrect: false },
        ],
    },
    {
        question: 'El Tribunal “Ad-Hoc” se forma para:',
        options: [
            { text: 'Juzgar a los municipios.', isCorrect: false },
            { text: 'Fallar las cuentas del propio Tribunal.', isCorrect: true },
            { text: 'Reemplazar al Presidente.', isCorrect: false },
            { text: 'Resolver recursos.', isCorrect: false },
        ],
    },
    {
        question: '¿Quién preside el Tribunal “Ad-Hoc”?',
        options: [
            { text: 'El Vocal más antiguo.', isCorrect: false },
            { text: 'El Juez Civil y Comercial de 1ª circunscripción.', isCorrect: true },
            { text: 'El Secretario del Tribunal.', isCorrect: false },
            { text: 'El Gobernador.', isCorrect: false },
        ],
    },
    {
        question: 'La Presidencia se ejerce:',
        options: [
            { text: 'Vitaliciamente.', isCorrect: false },
            { text: 'Rotativamente por 1 año.', isCorrect: true },
            { text: 'Por designación del Ejecutivo.', isCorrect: false },
            { text: 'Por votación popular.', isCorrect: false },
        ],
    },
    {
        question: 'Una atribución del Presidente es:',
        options: [
            { text: 'Dictar la Constitución.', isCorrect: false },
            { text: 'Convocar Acuerdos Plenarios.', isCorrect: true },
            { text: 'Designar legisladores.', isCorrect: false },
            { text: 'Fijar impuestos.', isCorrect: false },
        ],
    },
    {
        question: 'El Presidente es el:',
        options: [
            { text: 'Representante legal y jefe administrativo del Tribunal.', isCorrect: true },
            { text: 'Jefe de la Legislatura.', isCorrect: false },
            { text: 'Auditor general.', isCorrect: false },
            { text: 'Ministro de Economía.', isCorrect: false },
        ],
    },
    {
        question: 'Los Vocales son responsables de:',
        options: [
            { text: 'La recaudación.', isCorrect: false },
            { text: 'La gestión integral de control de áreas bajo su jurisdicción.', isCorrect: true },
            { text: 'Dictar leyes.', isCorrect: false },
            { text: 'Nombrar jueces.', isCorrect: false },
        ],
    },
    {
        question: 'Los Vocales deben elaborar:',
        options: [
            { text: 'El reglamento electoral.', isCorrect: false },
            { text: 'La Memoria Anual de su Vocalía.', isCorrect: true },
            { text: 'El presupuesto provincial.', isCorrect: false },
            { text: 'La Constitución.', isCorrect: false },
        ],
    },
    {
        question: 'Los pronunciamientos del Tribunal constituyen:',
        options: [
            { text: 'Opiniones consultivas.', isCorrect: false },
            { text: 'Doctrina legal aplicable.', isCorrect: true },
            { text: 'Consejos internos.', isCorrect: false },
            { text: 'Dictámenes no vinculantes.', isCorrect: false },
        ],
    },
    {
        question: 'El personal es designado, promovido y removido por:',
        options: [
            { text: 'El Ejecutivo.', isCorrect: false },
            { text: 'El Tribunal de Cuentas.', isCorrect: true },
            { text: 'La Legislatura.', isCorrect: false },
            { text: 'La Corte.', isCorrect: false },
        ],
    },
    {
        question: 'Son responsables ante el Tribunal:',
        options: [
            { text: 'Todos los jueces.', isCorrect: false },
            { text: 'Funcionarios que administren fondos públicos.', isCorrect: true },
            { text: 'Legisladores.', isCorrect: false },
            { text: 'Particulares sin relación con el Estado.', isCorrect: false },
        ],
    },
    {
        question: 'Las rendiciones deben presentarse ante:',
        options: [
            { text: 'El Ejecutivo.', isCorrect: false },
            { text: 'El Tribunal de Cuentas.', isCorrect: true },
            { text: 'La Legislatura.', isCorrect: false },
            { text: 'La Contaduría.', isCorrect: false },
        ],
    },
    {
        question: 'El Tribunal puede:',
        options: [
            { text: 'Aprobar o desaprobar rendiciones.', isCorrect: true },
            { text: 'Dictar sentencias penales.', isCorrect: false },
            { text: 'Recaudar impuestos.', isCorrect: false },
            { text: 'Convocar elecciones.', isCorrect: false },
        ],
    },
    {
        question: 'El Juicio de Cuentas determina:',
        options: [
            { text: 'Responsabilidad contable.', isCorrect: true },
            { text: 'Responsabilidad penal.', isCorrect: false },
            { text: 'Responsabilidad civil.', isCorrect: false },
            { text: 'Ninguna.', isCorrect: false },
        ],
    },
    {
        question: 'Si un responsable no rinde cuentas:',
        options: [
            { text: 'Se declara incompetencia.', isCorrect: false },
            { text: 'El Tribunal puede formularlas de oficio.', isCorrect: true },
            { text: 'Lo sanciona el Ejecutivo.', isCorrect: false },
            { text: 'Se archiva la causa.', isCorrect: false },
        ],
    },
    {
        question: 'Este juicio determina:',
        options: [
            { text: 'Responsabilidad administrativa y patrimonial.', isCorrect: true },
            { text: 'Responsabilidad penal.', isCorrect: false },
            { text: 'Responsabilidad electoral.', isCorrect: false },
            { text: 'Ninguna.', isCorrect: false },
        ],
    },
    {
        question: 'Las resoluciones admiten:',
        options: [
            { text: 'Ningún recurso.', isCorrect: false },
            { text: 'Recursos de reconsideración y apelación según la ley.', isCorrect: true },
            { text: 'Amparo directo.', isCorrect: false },
            { text: 'Solo revisión judicial.', isCorrect: false },
        ],
    },
    {
        question: 'Los fallos firmes del Tribunal son:',
        options: [
            { text: 'No ejecutorios.', isCorrect: false },
            { text: 'Ejecutorios de pleno derecho.', isCorrect: true },
            { text: 'Necesitan homologación legislativa.', isCorrect: false },
            { text: 'Carecen de valor legal.', isCorrect: false },
        ],
    },
    {
        question: 'Las notificaciones pueden realizarse:',
        options: [
            { text: 'Solo en persona.', isCorrect: false },
            { text: 'Por cédula, telegrama u otros medios habilitados.', isCorrect: true },
            { text: 'Exclusivamente judiciales.', isCorrect: false },
            { text: 'Por edictos.', isCorrect: false },
        ],
    },
    {
        question: 'Los vicios deben plantearse:',
        options: [
            { text: 'En cualquier momento.', isCorrect: false },
            { text: 'En el momento en que se advierten.', isCorrect: true },
            { text: 'Solo al final del proceso.', isCorrect: false },
            { text: 'Ante la Legislatura.', isCorrect: false },
        ],
    },
    {
        question: 'La prejudicialidad implica:',
        options: [
            { text: 'El Tribunal no actúa si existe causa penal previa sobre los mismos hechos.', isCorrect: true },
            { text: 'Siempre tiene prioridad el Tribunal.', isCorrect: false },
            { text: 'Suspende automáticamente el juicio penal.', isCorrect: false },
            { text: 'No tiene efectos.', isCorrect: false },
        ],
    },
    {
        question: 'Los funcionarios deben denunciar:',
        options: [
            { text: 'Irregularidades en la hacienda pública.', isCorrect: true },
            { text: 'Solo actos políticos.', isCorrect: false },
            { text: 'Hechos electorales.', isCorrect: false },
            { text: 'Contratos privados.', isCorrect: false },
        ],
    },
    {
        question: '¿Cuántos vocales deben ser contadores públicos?',
        options: [
            { text: '1.', isCorrect: false },
            { text: '2.', isCorrect: false },
            { text: '3.', isCorrect: true },
            { text: '4.', isCorrect: false },
        ],
    },
    {
        question: 'El juramento de los miembros se presta:',
        options: [
            { text: 'Siempre ante la Legislatura.', isCorrect: false },
            { text: 'Ante el Tribunal; si integración total, ante la Legislatura.', isCorrect: true },
            { text: 'Ante el Ejecutivo.', isCorrect: false },
            { text: 'Ante la Corte.', isCorrect: false },
        ],
    },
    {
        question: 'Los miembros del Tribunal gozan de:',
        options: [
            { text: 'Ninguna inmunidad.', isCorrect: false },
            { text: 'Las mismas prerrogativas que el STJ.', isCorrect: true },
            { text: 'Privilegios menores.', isCorrect: false },
            { text: 'Inmunidad parlamentaria.', isCorrect: false },
        ],
    },
    {
        question: 'Una función disciplinaria del Tribunal es:',
        options: [
            { text: 'Aplicar multas.', isCorrect: true },
            { text: 'Destituir gobernadores.', isCorrect: false },
            { text: 'Reformar la Constitución.', isCorrect: false },
            { text: 'Crear municipios.', isCorrect: false },
        ],
    },
    {
        question: 'Las multas del Tribunal se comunican:',
        options: [
            { text: 'A la Legislatura.', isCorrect: false },
            { text: 'Al superior jerárquico del sancionado.', isCorrect: true },
            { text: 'A la Corte Suprema.', isCorrect: false },
            { text: 'A la Fiscalía.', isCorrect: false },
        ],
    },
    {
        question: 'El monto máximo de las multas puede ser:',
        options: [
            { text: 'Dos veces la retribución mínima provincial.', isCorrect: true },
            { text: 'Un mes de salario.', isCorrect: false },
            { text: 'Sin límite.', isCorrect: false },
            { text: 'Solo simbólico.', isCorrect: false },
        ],
    },
    {
        question: 'El Tribunal puede pedir auxilio de:',
        options: [
            { text: 'La Corte.', isCorrect: false },
            { text: 'La fuerza pública.', isCorrect: true },
            { text: 'El Ejecutivo.', isCorrect: false },
            { text: 'La Legislatura.', isCorrect: false },
        ],
    },
    {
        question: 'El Tribunal debe presentar la Memoria Anual a la Cámara de Diputados antes del:',
        options: [
            { text: '31 de diciembre.', isCorrect: false },
            { text: '1 de marzo.', isCorrect: true },
            { text: '10 de abril.', isCorrect: false },
            { text: '30 de junio.', isCorrect: false },
        ],
    },
    {
        question: 'Los entes bajo jurisdicción deben comunicar:',
        options: [
            { text: 'Solo gastos extraordinarios.', isCorrect: false },
            { text: 'Todas las normas legales vinculadas a su gestión.', isCorrect: true },
            { text: 'Balances privados.', isCorrect: false },
            { text: 'Nada.', isCorrect: false },
        ],
    },
    {
        question: 'El Presidente firma órdenes de pago junto con:',
        options: [
            { text: 'El Gobernador.', isCorrect: false },
            { text: 'El Director de Administración.', isCorrect: true },
            { text: 'El Vocal más antiguo.', isCorrect: false },
            { text: 'La Contaduría.', isCorrect: false },
        ],
    },
    {
        question: 'En caso de subrogancia, la bonificación corresponde:',
        options: [
            { text: 'Siempre.', isCorrect: false },
            { text: 'Solo si cumple todas las funciones de la Vocalía.', isCorrect: true },
            { text: 'Nunca.', isCorrect: false },
            { text: 'A decisión del Ejecutivo.', isCorrect: false },
        ],
    },
    {
        question: 'El Tribunal “Ad-Hoc” se integra con:',
        options: [
            { text: 'Un Juez + 2 contadores sorteados.', isCorrect: true },
            { text: '3 vocales titulares.', isCorrect: false },
            { text: 'Legisladores.', isCorrect: false },
            { text: 'Ministros del Ejecutivo.', isCorrect: false },
        ],
    },
    {
        question: 'Los honorarios en el Tribunal “Ad-Hoc”:',
        options: [
            { text: 'Son para todos.', isCorrect: false },
            { text: 'Solo para los contadores vocales, no para el Juez.', isCorrect: true },
            { text: 'Exclusivos del Juez.', isCorrect: false },
            { text: 'Inexistentes.', isCorrect: false },
        ],
    },
    {
        question: 'El Tribunal puede delegar potestades en:',
        options: [
            { text: 'Cualquier funcionario.', isCorrect: false },
            { text: 'Funcionarios designados, salvo potestades originarias.', isCorrect: true },
            { text: 'Legisladores.', isCorrect: false },
            { text: 'Gobernadores.', isCorrect: false },
        ],
    },
    {
        question: 'El recurso de reconsideración se plantea:',
        options: [
            { text: 'Ante el mismo Tribunal.', isCorrect: true },
            { text: 'En la Legislatura.', isCorrect: false },
            { text: 'En el Ejecutivo.', isCorrect: false },
            { text: 'En la Justicia Federal.', isCorrect: false },
        ],
    },
    {
        question: 'La responsabilidad patrimonial se determina en:',
        options: [
            { text: 'Juicio Administrativo de Responsabilidad.', isCorrect: false },
            { text: 'Juicio de Cuentas.', isCorrect: true },
            { text: 'Juicio penal.', isCorrect: false },
            { text: 'Ninguno.', isCorrect: false },
        ],
    },
    {
        question: 'Una función de asesoramiento es:',
        options: [
            { text: 'Proponer proyectos normativos al Legislativo.', isCorrect: true },
            { text: 'Dictar sentencias penales.', isCorrect: false },
            { text: 'Reformar la Constitución.', isCorrect: false },
            { text: 'Convocar elecciones.', isCorrect: false },
        ],
    },
    {
        question: 'Una de las funciones de publicidad es:',
        options: [
            { text: 'Publicar resoluciones en el Boletín Oficial.', isCorrect: true },
            { text: 'Aprobar leyes.', isCorrect: false },
            { text: 'Recaudar tributos.', isCorrect: false },
            { text: 'Dictar fallos penales.', isCorrect: false },
        ],
    },
    {
        question: 'Los miembros son inamovibles:',
        options: [
            { text: 'Hasta 65 años.', isCorrect: false },
            { text: 'Mientras dure la buena conducta.', isCorrect: true },
            { text: 'Hasta decisión del Ejecutivo.', isCorrect: false },
            { text: 'Vitaliciamente.', isCorrect: false },
        ],
    },
    {
        question: 'La responsabilidad administrativa es:',
        options: [
            { text: 'Política.', isCorrect: false },
            { text: 'Por incumplimiento de deberes en el cargo.', isCorrect: true },
            { text: 'Penal.', isCorrect: false },
            { text: 'Electoral.', isCorrect: false },
        ],
    },
    {
        question: 'Los recursos judiciales contra resoluciones del Tribunal se tramitan:',
        options: [
            { text: 'Según Constitución Provincial y leyes especiales.', isCorrect: true },
            { text: 'Directamente en Corte Suprema.', isCorrect: false },
            { text: 'En el Ejecutivo.', isCorrect: false },
            { text: 'En la Legislatura.', isCorrect: false },
        ],
    },
    {
        question: 'El Tribunal puede auditar:',
        options: [
            { text: 'Solo fondos provinciales.', isCorrect: false },
            { text: 'Fondos provinciales, nacionales e internacionales administrados por entes bajo su control.', isCorrect: true },
            { text: 'Solo aportes municipales.', isCorrect: false },
            { text: 'Ninguno externo.', isCorrect: false },
        ],
    },
    {
        question: 'Una potestad de interpretación de la ley es:',
        options: [
            { text: 'Dictar doctrina legal aplicable.', isCorrect: true },
            { text: 'Dictar leyes nacionales.', isCorrect: false },
            { text: 'Reformar la Constitución.', isCorrect: false },
            { text: 'Aprobar presupuestos.', isCorrect: false },
        ],
    },
    {
        question: 'El Tribunal puede interponer:',
        options: [
            { text: 'Acción de inconstitucionalidad de leyes que afecten sus facultades.', isCorrect: true },
            { text: 'Amparo electoral.', isCorrect: false },
            { text: 'Juicio político a jueces.', isCorrect: false },
            { text: 'Recursos extraordinarios en Nación.', isCorrect: false },
        ],
    },
];

const App = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [userAnswers, setUserAnswers] = useState([]);
    const [showResults, setShowResults] = useState(false);

    const handleAnswerClick = (isCorrect, selectedOptionIndex) => {
        const updatedAnswers = [...userAnswers, { isCorrect, selectedOptionIndex }];
        setUserAnswers(updatedAnswers);

        if (currentQuestion < questionsData.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            setShowResults(true);
        }
    };

    if (showResults) {
        const correctAnswers = userAnswers.filter(answer => answer.isCorrect).length;
        const incorrectAnswers = userAnswers.length - correctAnswers;

        return (
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-2xl mx-auto animate-fade-in">
                <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Resultados del Examen</h1>
                <p className="text-xl text-center mb-4">
                    Has completado el examen. ¡Felicidades!
                </p>
                <div className="text-lg mb-6">
                    <p className="text-green-600 font-semibold text-center">
                        Respuestas correctas: {correctAnswers}
                    </p>
                    <p className="text-red-600 font-semibold text-center">
                        Respuestas incorrectas: {incorrectAnswers}
                    </p>
                </div>
                <div className="mt-8 space-y-4">
                    {questionsData.map((question, index) => {
                        const userAnswer = userAnswers[index];
                        return (
                            <div key={index} className="bg-gray-50 p-4 rounded-lg shadow-sm animate-fade-in">
                                <h2 className="text-md font-medium text-gray-800 mb-2">
                                    {index + 1}. {question.question}
                                </h2>
                                <div className="flex flex-col space-y-2">
                                    {question.options.map((option, optIndex) => {
                                        let optionClasses = 'p-3 rounded-md transition-colors duration-200 border-2 ';
                                        if (option.isCorrect) {
                                            optionClasses += 'bg-green-100 border-green-500 text-green-800';
                                        } else if (userAnswer.selectedOptionIndex === optIndex) {
                                            optionClasses += 'bg-red-100 border-red-500 text-red-800';
                                        } else {
                                            optionClasses += 'bg-white border-gray-300 text-gray-700';
                                        }
                                        return (
                                            <div key={optIndex} className={optionClasses}>
                                                {option.text}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    }

    const currentQ = questionsData[currentQuestion];

    return (
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-2xl mx-auto animate-fade-in">
            <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
                Examen - Ley 831-A
            </h1>
            <div className="text-lg font-medium mb-4 text-gray-700">
                Pregunta {currentQuestion + 1} de {questionsData.length}
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-inner mb-6">
                <p className="text-xl font-semibold text-gray-900 leading-relaxed">
                    {currentQ.question}
                </p>
            </div>
            <div className="space-y-4">
                {currentQ.options.map((option, index) => (
                    <button
                        key={index}
                        className="w-full text-left p-4 rounded-lg border-2 border-blue-500 bg-blue-50 text-blue-800 font-medium hover:bg-blue-100 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform hover:scale-105"
                        onClick={() => handleAnswerClick(option.isCorrect, index)}
                    >
                        {option.text}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default App;