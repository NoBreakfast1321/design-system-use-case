# Cursor Component Generation Rules (Catalyst)

## Estrutura de Arquivos

Ao criar um novo componente, **sempre**:

- O nome do componente deve ser **PascalCase**.
- Criar uma pasta em:
  `app/components/<NomeDoComponente>/`

A pasta deve conter exatamente **dois arquivos**:

```
app/components/<NomeDoComponente>/
  ├ index.tsx
  └ tv.ts
```

---

## Arquivo: `tv.ts`

Este arquivo define os **tokens, variants e tipos**.

### Sempre exporte as seguintes 3–4 types:

1. `<NomeDoComponente>TvProps`
2. `Native<NomeDoComponente>Props`
3. `<NomeDoComponente>OwnProps`
4. `<NomeDoComponente>Props` (interseção final)

#### Regras:

```ts
export type <NomeDoComponente>TvProps = VariantProps<typeof <nomeDoComponente>Tv>;
```

Para `Native<NomeDoComponente>Props`:

- Se o componente baseia-se em um **elemento HTML**, usar:
  ```ts
  export type Native<NomeDoComponente>Props = React.ComponentPropsWithRef<'button'>; // exemplo
  ```
- Se **não** precisa de `ref`, usar:
  ```ts
  React.ComponentPropsWithoutRef<"div">;
  ```
- Se baseia-se em um **componente Radix**, importar e usar o tipo base correspondente, por exemplo:
  ```ts
  import * as RadixDialog from "@radix-ui/react-dialog";
  export type NativeDialogProps = RadixDialog.DialogProps;
  ```

Se não houver herança direta (componente composto), deixar **type vazio**:

```ts
export type Native<NomeDoComponente>Props = {};
```

Para `<NomeDoComponente>OwnProps`:

- Defina somente **as props próprias** do componente, que:
  - não vêm dos tokens
  - não vêm do elemento base
  - não são `VariantProps`
- Pode ser vazio:
  ```ts
  export type <NomeDoComponente>OwnProps = {};
  ```

Tipo final:

```ts
export type <NomeDoComponente>Props =
  <NomeDoComponente>TvProps &
  Native<NomeDoComponente>Props &
  <NomeDoComponente>OwnProps;
```

---

## Arquivo: `index.tsx` (Implementação do Componente)

A implementação do componente deve sempre:

- Importar `clsx`
- Importar `<NomeDoComponente>Tv` e `<NomeDoComponente>Props` do `tv.ts`
- Executar o `tv()` passando as **variant props**
- Compor classes usando `clsx`
- Usar `slots.<slotName>` diretamente como string de classe
- Repassar `...restProps` ao elemento base
- Nunca declarar CSS ou Tailwind inline
- Nunca acessar tokens diretamente

### Estrutura Base (usar `Button` como referência)

````tsx
import clsx from "clsx";
import { type <NomeDoComponente>Props, <nomeDoComponente>Tv } from "./tv";

export const <NomeDoComponente> = ({
  className,
  ...restProps
}: <NomeDoComponente>Props) => {
  const slots = <nomeDoComponente>Tv(restProps);

  return (
    <elemento-base
      className={clsx(slots.base, className)}
      {...restProps}
    >
      {/* Se existir slot de conteúdo textual */}
      {"label" in slots && restProps.label ? (
        <span className={clsx(slots.label)}>{restProps.label}</span>
      ) : restProps.children ? (
        restProps.children
      ) : null}
    </elemento-base>
  );
};

---

## Tokens → tv()

Sempre exportar uma constante:

```ts
export const <nomeDoComponente>Tv = tv({
  slots: { ... },
  variants: { ... },
  compoundVariants: [ ... ],
});
````

### Como mapear tokens de `tokens.css`:

Se existir um token:

```
buttonSlotsBaseOutlineOffset
```

Então:

- Ele corresponde ao slot `base`
- Deve entrar em `slots.base`
- Usando Tailwind CSS com arbitrary value:
  ```ts
  base: "outline-offset-[--buttonSlotsBaseOutlineOffset]";
  ```

#### Se o token tiver valor **negativo**, prefixar com `-`:

```ts
base: "-outline-offset-[--buttonSlotsBaseOutlineOffset]";
```

Não inventar nomes de tokens.
Se um token não existir, **não criar** arbitrários sem autorização.

---

## Arquivo: `index.tsx`

Estrutura fixa:

```tsx
import * as React from 'react';
import { <nomeDoComponente>Tv } from './tv';
import type { <NomeDoComponente>Props } from './tv';

export const <NomeDoComponente> = React.forwardRef<HTMLButtonElement, <NomeDoComponente>Props>(
  (props, ref) => {
    const { className, ...rest } = props;
    const slots = <nomeDoComponente>Tv();
    return (
      <button ref={ref} className={slots.base({ class: className })} {...rest} />
    );
  }
);
<NomeDoComponente>.displayName = '<NomeDoComponente>';
```

Regras importantes:

- Nunca repetir o TV no arquivo principal.
- Nunca declarar estilos diretamente no `index.tsx`.
- Nunca redefinir tokens manualmente.
- O `displayName` é obrigatório.
- Use ComponentRef se aplicável porque ElementRef está deprecated.
- Limite-se somente ao escopo do componente solicitado.
- Importar o respectivo arquivo CSS localizado em /app/tokens.
- Ao lidar com tokens typography, não inclua a utility class "font-" e use o prefixo "font:" antes do nome do token dentro dos colchetes, resultando em algo como "[font:--buttonSlotsLabelTypography]". Os tokens que incluem "FontWeight" no nome não precisam disso.
- Não crie stories.
- Lembre-se que slots são funções. Então é necessário chamar a função. Só fazer, por exemplo, slots.base não é suficiente. É necessário fazer slots.base() ao invés disso.

---

## Exemplos de Nomes

| Nome pedido | Pasta         | Const TV       | Types                                                                                 |
| ----------- | ------------- | -------------- | ------------------------------------------------------------------------------------- |
| Button      | `Button/`     | `buttonTv`     | `ButtonTvProps`, `NativeButtonProps`, `ButtonOwnProps`, `ButtonProps`                 |
| Icon Button | `IconButton/` | `iconButtonTv` | `IconButtonTvProps`, `NativeIconButtonProps`, `IconButtonOwnProps`, `IconButtonProps` |
| Dialog      | `Dialog/`     | `dialogTv`     | `DialogTvProps`, `NativeDialogProps`, `DialogOwnProps`, `DialogProps`                 |

---

## Registro do Componente em `app/components/index.ts`

Sempre que um novo componente for criado em
`app/components/<NomeDoComponente>/`
ele deve ser **exportado centralmente** no arquivo:

---

## Resumo

**Não improvisar. Não renomear estruturas. Não criar variantes sem tokens.
O objetivo é consistência, previsibilidade e composição.**

```
Componente = TV (tokens + variants) + Types bem definidos + index.tsx mínimo.
```
