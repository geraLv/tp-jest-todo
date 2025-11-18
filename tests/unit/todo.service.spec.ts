
import { TodoService } from '../../src/services/todo.service';
describe('TodoService', () => {
  let svc: TodoService;

  // beforeEach() se ejecuta antes de cada test.
  // Crea una nueva instancia para que los tests no compartan estado.
  beforeEach(() => {
    svc = new TodoService();
  });

  // it() define un caso de prueba individual.
  // Dentro escribimos lo que esperamos que haga el método.
  it('crea un todo válido', () => {
    const todo = svc.create('Aprender Jest');
    // expect() compara el resultado con lo esperado.
    expect(todo.id).toBeDefined(); // el id debe existir
    expect(todo.title).toBe('Aprender Jest'); // el título debe coincidir
    expect(todo.completed).toBe(false); // debe crearse como no completado
    expect(svc.list()).toHaveLength(1); // ahora hay un elemento
  });

  it('lanza error si el título es corto', () => {
    // expect(() => fn()).toThrow() espera un error con cierto mensaje
    expect(() => svc.create('a')).toThrow('Title must have at least 2 chars');
  });

  it('toggle cambia el flag completed', () => {
    const t = svc.create('Item');
    const toggled = svc.toggle(t.id);
    expect(toggled.completed).toBe(true);
  });

  it('update modifica el título', () => {
    const t = svc.create('Original');
    const updated = svc.update(t.id, 'Actualizado');
    expect(updated.title).toBe('Actualizado');
    expect(svc.list()[0].title).toBe('Actualizado');
  });

  it('update lanza error si el todo no existe o el título es inválido', () => {
    expect(() => svc.update('nope', 'Nuevo')).toThrow('Todo not found');
    const t = svc.create('AA');
    expect(() => svc.update(t.id, 'a')).toThrow('Title must have at least 2 chars');
  });

  it('remove elimina por id', () => {
    const t = svc.create('Borrar');
    svc.remove(t.id);
    expect(svc.list()).toHaveLength(0);
  });

  it('remove lanza error si no existe', () => {
    expect(() => svc.remove('nope')).toThrow('Todo not found');
  });
});

describe('TodoService.stats()', () => {
  it('devuelve totales correctos (total, completed, pending)', () => {
    const svc = new TodoService();
    svc.create('AA');
    const b = svc.create('BB');
    svc.create('CC');

    svc.toggle(b.id);

    const stats = svc.stats();
    expect(stats).toEqual({ total: 3, completed: 1, pending: 2 });
  });
});
