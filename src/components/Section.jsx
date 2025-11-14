
const Section = ({ children, corFundo, altura, espacamento, modeloCaixa, corTexto}) => {

  const style = `
    ${corFundo}
    ${corTexto}
    ${altura}
    ${espacamento}
    ${modeloCaixa}
  `;

  return (
    <>
      <section className={style}>{children}</section>
    </>
  );
}

export default Section;
