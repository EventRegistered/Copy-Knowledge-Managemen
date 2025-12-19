$paths = @(
"src/modules/notes/domain/note.entity.ts",
"src/modules/notes/domain/note.repository.ts",
"src/modules/notes/domain/note.errors.ts",

"src/modules/notes/application/use-cases/create-note.usecase.ts",
"src/modules/notes/application/use-cases/list-notes.usecase.ts",
"src/modules/notes/application/use-cases/get-note.usecase.ts",
"src/modules/notes/application/use-cases/update-note.usecase.ts",
"src/modules/notes/application/use-cases/delete-note.usecase.ts",

"src/modules/notes/infrastructure/repositories/note.mssql.repository.ts",
"src/modules/notes/infrastructure/note.provider.ts",

"src/modules/notes/presentation/note.controller.ts",
"src/modules/notes/presentation/note.routes.ts",

"src/shared/middleware/error.middleware.ts",
"src/server.ts"
)

$paths | ForEach-Object {
    New-Item -ItemType File -Path $_ -Force
}
